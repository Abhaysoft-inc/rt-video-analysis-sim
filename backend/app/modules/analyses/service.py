import uuid
from .schemas import AnalysisCreationResponse, AnalysisStage

async def create_new_analysis(video_url:str) -> AnalysisCreationResponse:
    analysis_id = uuid.uuid4()
    return AnalysisCreationResponse(
        analysis_id=analysis_id,
        status=AnalysisStage.QUEUED
    )
