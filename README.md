# Audio Transcriptor

A modern web application that lets users upload audio files and convert them into text using the Sarvam AI transcription model **saaras:v3**.

## Overview

This project combines a lightweight Python backend with a React-based frontend to provide a seamless audio-to-text experience. Users can upload an audio file, send it to the backend for transcription, and view the generated transcript directly in the browser.

## Features

- Upload audio files through an intuitive web interface
- Transcribe audio using Sarvam AI's speech-to-text model **saaras:v3**
- Display the generated transcript in the frontend
- Save transcript output in the backend upload directory
- Support for local development with Flask and Vite

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios

### Backend
- Python
- Flask
- Flask CORS
- python-dotenv
- Sarvam AI SDK

## Project Structure

```text
backend_service/
  app.py
  requirements.txt
  uploads/
frontend_service/
  src/
  package.json
  vite.config.js
```

## Prerequisites

Before running the project, make sure you have:

- Python 3.10 or later
- Node.js 18 or later
- A valid Sarvam AI API key

## Environment Setup

Create a `.env` file inside the backend service directory and add your Sarvam API key:

```env
SARVAM_API_KEY=your_sarvam_api_key_here
```

## Installation and Running

### 1. Backend Setup

```bash
cd backend_service
python -m venv .audio-service
.audio-service\Scripts\activate
pip install -r requirements.txt
python app.py
```

The backend will run on:

```text
http://127.0.0.1:5000
```

### 2. Frontend Setup

Open a new terminal and run:

```bash
cd frontend_service
npm install
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

## Usage

1. Open the frontend in your browser.
2. Upload an audio file.
3. Click the submit button.
4. The transcript will be generated and displayed on the screen.

## Notes

- The backend currently saves generated transcript content under the uploads/transcripts folder.
- The transcription endpoint is available at `/audio-transcript`.
- The application is intended for local development and demo purposes.

## License

This project is for educational and demonstration purposes.
