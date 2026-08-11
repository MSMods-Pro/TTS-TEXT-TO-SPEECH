from fastapi import FastAPI, Form, HTTPException
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import edge_tts
import uuid
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/tts")
async def generate_tts(
    text: str = Form(...),
    voice: str = Form(...),
    rate: str = Form(...),
    pitch: str = Form(...)
):
    try:
        output_file = f"/tmp/{uuid.uuid4()}.mp3"
        
        communicate = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch)
        await communicate.save(output_file)
        
        if not os.path.exists(output_file):
            raise HTTPException(status_code=500, detail="Failed to generate audio file.")
            
        return FileResponse(
            path=output_file, 
            media_type="audio/mpeg", 
            filename="youtube_voice.mp3"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
