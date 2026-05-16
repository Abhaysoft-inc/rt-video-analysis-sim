from pydantic import BaseModel

class AnalysisRequestModel(BaseModel):
    video_url:str

