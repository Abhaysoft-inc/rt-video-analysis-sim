import asyncio
from .datadb import jobs
from .schemas import AnalysisStage, AnalysisSSEResponse
import datetime

async def run_analysis(analysis_id:str):
    await add_event(analysis_id, AnalysisStage.DOWNLOADING_VIDEO, 20.0, "Downloading video...")
    await asyncio.sleep(3)

    await add_event(analysis_id, AnalysisStage.EXTRACTING_FRAMES, 40.0, "Extracting frames...")
    await asyncio.sleep(6)

    await add_event(analysis_id, AnalysisStage.DETECTING_ACTIONS, 60.0, "Detecting actions...")
    await asyncio.sleep(10)

    await add_event(analysis_id, AnalysisStage.SEGMENTING_ROUNDS, 80.0, "Segmenting rounds...")
    await asyncio.sleep(5)

    await add_event(analysis_id, AnalysisStage.GENERATING_INSIGHTS, 95.0, "Generating insights...")
    await asyncio.sleep(3)

    await add_event(analysis_id, AnalysisStage.COMPLETED, 100.0, "Analysis completed.")


async def add_event(analysis_id, stage, progress, message):
    job = jobs[analysis_id]

    event_id = len(job["events"])+1

    event = {
        "id":event_id,
        "stage":stage,
        "progress":progress,
        "message":message,
        "timestamp":datetime.datetime.now(datetime.UTC).isoformat()
    }

    job["events"].append(event)
    job["status"] = stage