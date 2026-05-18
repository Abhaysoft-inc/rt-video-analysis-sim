# Setup Instructions

## Prerequisites

- [Docker](https://www.docker.com/) and Docker Compose (Recommended)
- Node.js (for local frontend development)
- Python 3.10+ (for local backend development)

## Option 1: Run via Docker Compose (Recommended)

The simplest way to spin up the entire stack is with Docker.

1. Ensure Docker Desktop or the Docker daemon is running.
2. From the root of the project, run:
   ```bash
   docker-compose up --build
   ```
3. Access the application:
   - **Frontend:** http://localhost:8080
   - **Backend API:** http://localhost:3001
   - **API Docs:** http://localhost:3001/docs

---

## Option 2: Run Locally (Without Docker)

### Backend Setup (FastAPI)

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv .venv
   
   # On Windows:
   .\.venv\Scripts\activate
   # On macOS/Linux:
   source .venv/bin/activate
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the Uvicorn server:
   ```bash
   # Make sure you are in the backend directory
   set PYTHONPATH=./app
   uvicorn app.main:app --reload
   ```

### Frontend Setup (React/Vite)

1. Open a new terminal and navigate to the client folder:
   ```bash
   cd client
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Running Tests

To run the backend test suite:
1. Navigate to the `backend` folder.
2. Ensure your virtual environment is active.
3. Run `pytest`:
   ```bash
   pytest tests/
   ```

## AI Usage Disclosure

In the spirit of transparency, I utilized **Gemini 3.1 Pro using GitHub Copilot** to assist with the following aspects of this project:
- **UI & Integration:** Building the minimalist Analysis Page and integrating the Server-Sent Events (SSE) stream.
- **Testing:** Serving as a learning tool to help me understand and write the test cases for the FastAPI backend, as I am a beginner at writing tests.
- **Debugging & DevOps:** Resolving Docker Compose module pathing issues and implementing a fetch-based workaround for Native EventSource 404 handling.