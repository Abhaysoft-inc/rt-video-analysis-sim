from fastapi import APIRouter
from .schemas import AnalysisRequestModel

router = APIRouter()

@router.post("/analyses")
async def start_analysis(video:AnalysisRequestModel):
    return {"status: hello"}

