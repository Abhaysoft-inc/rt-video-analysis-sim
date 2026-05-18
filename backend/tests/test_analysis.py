import sys
import os
backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(backend_dir)
sys.path.append(os.path.join(backend_dir, "app"))

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_create_analysis():

    response = client.post(
        "/api/analyses",
        json={
            "video_url": "test.mp4"
        }
    )

    assert response.status_code == 200

    data = response.json()

    assert "analysis_id" in data
    assert data["status"] == "queued"

def test_get_analysis():

    create_response = client.post(
        "/api/analyses",
        json={
            "video_url": "test.mp4"
        }
    )
    assert create_response.status_code == 200
    analysis_id = create_response.json()["analysis_id"]

    # Now fetch it using the GET route
    response = client.get(f"/api/analyses/{analysis_id}")
    
    assert response.status_code == 200
    data = response.json()
    assert data["status"] in ["queued", "downloading_video"]
    assert "last_event" in data
    
def test_get_analysis_not_found():
    # Fetch an invalid UUID
    import uuid
    invalid_id = str(uuid.uuid4())
    
    response = client.get(f"/api/analyses/{invalid_id}")
    assert response.status_code == 404
    assert response.json()["detail"] == "Analysis not found"

def test_stream_analysis():
    import json
    import uuid
    import time
    from modules.analyses.datadb import jobs  # type: ignore
    from modules.analyses.schemas import AnalysisStage  # type: ignore
    
    # 1. First use the API to initialize the job correctly to avoid memory aliasing
    create_response = client.post(
        "/api/analyses",
        json={"video_url": "test.mp4"}
    )
    analysis_id_str = create_response.json()["analysis_id"]
    analysis_id = uuid.UUID(analysis_id_str)

    # 2. We inject a mock event and set status to COMPLETED so the generator loop breaks
    import datetime
    jobs[analysis_id]["events"].append({
        "id": 1,
        "stage": AnalysisStage.DOWNLOADING_VIDEO,
        "progress": 20.0,
        "message": "Starting manual test...",
        "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat()
    })
    jobs[analysis_id]["status"] = "completed"

    # 3. Open a streaming connection using FastAPI's TestClient
    with client.stream("GET", f"/api/analyses/{analysis_id_str}/stream") as response:
        assert response.status_code == 200
        assert "text/event-stream" in response.headers["content-type"]
        
        events_received = 0
        
        # 3. Iterate over the yielded bytes in the stream
        for line in response.iter_lines():
            
            
            # iter_lines can return empty strings for the \n\n blank lines in SSE
            if not line:
                continue
                
            if line.startswith("data: "):
                event_data = json.loads(line.replace("data: ", ""))
                
                assert "stage" in event_data
                assert "progress" in event_data
                assert "message" in event_data
                
                events_received += 1
                
                if events_received >= 1:
                    break



def test_worker():
    import asyncio
    import uuid
    from unittest.mock import patch
    from modules.analyses.datadb import jobs  # type: ignore
    from modules.analyses.schemas import AnalysisStage  # type: ignore
    from modules.analyses.worker import run_analysis  # type: ignore
    
    # Setup initial mock job state
    analysis_id = uuid.uuid4()
    jobs[analysis_id] = {
        "status": AnalysisStage.QUEUED,
        "events": []
    }
    
    # We patch asyncio.sleep to return immediately so the test runs instantly
    with patch("modules.analyses.worker.asyncio.sleep", return_value=None):
        # FIX: Provide the `analysis_id` as a UUID object, not a string!
        asyncio.run(run_analysis(analysis_id))
        
    # Verify the worker completely populated the states in the mock job
    job = jobs[analysis_id]
    
    assert job["status"] == AnalysisStage.COMPLETED
    assert len(job["events"]) == 6
    
    # Spot check final event
    final_event = job["events"][-1]
    assert final_event["stage"] == AnalysisStage.COMPLETED
    assert final_event["progress"] == 100.0
    assert final_event["message"] == "Analysis completed."