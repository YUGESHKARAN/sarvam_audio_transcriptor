
import os
from sarvamai import SarvamAI
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()


client = SarvamAI(
    api_subscription_key= os.getenv('SARVAM_API_KEY')
)


app = Flask(__name__)

CORS(app, resources={
    r"/":{"origins":["http://localhost:5173"]},
    r"/audio-transcript":{"origins":["http://localhost:5173"]},
})

@app.route("/", methods=["GET"])
def welcome():
    return jsonify({"message":"Welcome to audio processor"}), 200

@app.route("/audio-transcript", methods=["POST"])
def audio_service():
    audio = request.files["audio"]
    # audio = open("./uploads/audio_3.mp3", "rb")
    response = client.speech_to_text.transcribe(
        file=audio,
        model="saaras:v3",
        mode="transcribe"  # default mode
    )
    print(response)

    # Create transcript folder
    os.makedirs("./uploads/transcripts", exist_ok=True)

    filename = audio.name
    transcript_path = f"./uploads/transcripts/{filename}"

    # Save transcript
    with open(transcript_path, "w", encoding="utf-8") as f:
        f.write(str(response))
        
    return jsonify({"message":"file recieved successfully", "fileName":filename, "transcript":str(response.transcript)}), 200



if __name__ == "__main__":
    app.run(host="0.0.0.0", debug=True)