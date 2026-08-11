from fastapi import FastAPI, Form
from fastapi.responses import FileResponse
import edge_tts
import uuid

app = FastAPI()

@app.post("/api/tts")
async def generate_tts(text: str = Form(...), voice: str = Form(...), rate: str = Form(...), pitch: str = Form(...)):
    try:
        output_file = f"/tmp/{uuid.uuid4()}.mp3"
        
        rate_str = f"+{rate}%" if int(rate) >= 0 else f"{rate}%"
        pitch_str = f"+{pitch}Hz" if int(pitch) >= 0 else f"{pitch}Hz"
        
        communicate = edge_tts.Communicate(text, voice, rate=rate_str, pitch=pitch_str)
        await communicate.save(output_file)
        
        return FileResponse(output_file, media_type="audio/mpeg", filename="tts_output.mp3")
    except Exception as e:
        return {"error": str(e)}
