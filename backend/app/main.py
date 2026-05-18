import uvicorn

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from modules.analyses.routes import router as analysis_router

app = FastAPI()

app.include_router(analysis_router, prefix="/api")

origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "*" # did this coz i need in dev
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"hello"}

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=3001)