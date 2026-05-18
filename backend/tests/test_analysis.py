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
    

    create_response = client.post(
        "/api/analyses",
        json={"video_url": "test.mp4"}
    )
    analysis_id_str = create_response.json()["analysis_id"]
    analysis_id = uuid.UUID(analysis_id_str)

    import datetime
    jobs[analysis_id]["events"].append({
        "id": 1,
        "stage": AnalysisStage.DOWNLOADING_VIDEO,
        "progress": 20.0,
        "message": "Starting manual test...",
        "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat()
    })
    jobs[analysis_id]["status"] = "completed"


    with client.stream("GET", f"/api/analyses/{analysis_id_str}/stream") as response:
        assert response.status_code == 200
        assert "text/event-stream" in response.headers["content-type"]
        
        events_received = 0
        
       
        for line in response.iter_lines():
            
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
    
    analysis_id = uuid.uuid4()
    jobs[analysis_id] = {
        "status": AnalysisStage.QUEUED,
        "events": []
    }
    
    with patch("modules.analyses.worker.asyncio.sleep", return_value=None):
        asyncio.run(run_analysis(analysis_id))
        
    job = jobs[analysis_id]
    
    assert job["status"] == AnalysisStage.COMPLETED
    assert len(job["events"]) == 6
    
    final_event = job["events"][-1]
    assert final_event["stage"] == AnalysisStage.COMPLETED
    assert final_event["progress"] == 100.0
    assert final_event["message"] == "Analysis completed."