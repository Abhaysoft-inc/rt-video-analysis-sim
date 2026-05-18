import uuid
from .schemas import AnalysisCreationResponse, AnalysisStage, AnalysisSSEResponse
import asyncio
from .datadb import jobs
from .worker import run_analysis
import json

async def create_new_analysis(video_url:str) -> AnalysisCreationResponse:
    analysis_id = uuid.uuid4()
    jobs[analysis_id]= {
        "status":AnalysisStage.QUEUED,
        "events": []
    }
    print(jobs)

    asyncio.create_task(
        run_analysis(analysis_id)
    )

    return AnalysisCreationResponse(
        analysis_id=analysis_id,
        status=AnalysisStage.QUEUED
    )


async def event_generator(analysis_id:str):
        analysis_id = uuid.UUID(analysis_id)
        last_sent = 0

        while True:
            job = jobs.get(analysis_id)

            if not job:
                break

            events = job["events"]

            if last_sent < len(events):

                for event in events[last_sent:]:
                    response_model = AnalysisSSEResponse(
                        analysis_id=analysis_id,
                        stage=event["stage"],
                        progress=event["progress"],
                        message=event["message"],
                        timestamp=event["timestamp"]
                    )
                    # yield f"id: {event['id']}\n"
                    # yield f"data: {response_model.model_dump_json()}\n\n"

                    yield (
                        f"id: {event['id']}\n"
                        f"data: {response_model.model_dump_json()}\n\n"
                    )

                last_sent = len(events)

            if job["status"] == AnalysisStage.COMPLETED:
                break

            await asyncio.sleep(1)

