from fastapi import APIRouter, HTTPException
from .schemas import AnalysisRequest, AnalysisCreationResponse
from .service import create_new_analysis, event_generator
router = APIRouter()
from .datadb import jobs
import uuid
from fastapi.responses import StreamingResponse


@router.post("/analyses", response_model=AnalysisCreationResponse)
async def start_analysis(video: AnalysisRequest):
    response = await create_new_analysis(video.video_url)
    return response


@router.get("/analyses/{analysis_id}")
def get_analysis(analysis_id:str):
    try:
        analysis_uuid = uuid.UUID(analysis_id)
        if analysis_uuid not in jobs:
            raise HTTPException(status_code=404, detail="Analysis not found")
        
        job = jobs[analysis_uuid]
    
        last_event = job["events"][-1] if len(job["events"]) > 0 else None
        
        return {
            "status": job["status"],
            "last_event": last_event
        }
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid analysis ID format")


@router.get("/analyses/{analysis_id}/stream")
def stream_analysis(analysis_id:str):
    try:
        analysis_uuid = uuid.UUID(analysis_id)
        if analysis_uuid not in jobs:
            raise HTTPException(status_code=404, detail="Analysis not found")
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid analysis ID format")

    return StreamingResponse(
        event_generator(analysis_id),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive"
        }
    )
