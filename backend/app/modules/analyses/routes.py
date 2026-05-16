from fastapi import APIRouter
from .schemas import AnalysisRequest, AnalysisCreationResponse
from .service import create_new_analysis

router = APIRouter()

@router.post("/analyses", response_model=AnalysisCreationResponse)
async def start_analysis(video: AnalysisRequest):
    response = await create_new_analysis(video.video_url)
    return response

