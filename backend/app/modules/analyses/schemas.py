from pydantic import BaseModel
from uuid import UUID
from enum import Enum
from datetime import datetime

class AnalysisStage(str, Enum):
    QUEUED = "queued"
    DOWNLOADING_VIDEO = "downloading_video"
    EXTRACTING_FRAMES = "extracting_frames"
    DETECTING_ACTIONS = "detecting_actions"
    SEGMENTING_ROUNDS = "segmenting_rounds"
    GENERATING_INSIGHTS = "generating_insights"
    COMPLETED = "completed"
    FAILED = "failed"

class AnalysisRequest(BaseModel):
    video_url:str

class AnalysisCreationResponse(BaseModel):
    analysis_id:UUID
    status:AnalysisStage

class AnalysisSSEResponse(BaseModel):
    analysis_id:UUID
    stage: AnalysisStage
    progress: float
    message:str
    timestamp:datetime

