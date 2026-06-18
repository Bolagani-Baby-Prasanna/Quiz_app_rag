from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Quiz Generator API",
    description="Backend for RAG Quiz Application",
    version="1.0"
)

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # Later restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "status": "success",
        "message": "Backend Running Successfully"
    }


@app.post("/generate-quiz")
async def generate_quiz(
    file: UploadFile = File(...)
):
    """
    Receives uploaded PDF
    Returns dummy quiz for testing
    """

    print(f"Received File: {file.filename}")

    quiz = [
        {
            "question": "What is Machine Learning?",
            "options": [
                "AI Technique",
                "Database",
                "Compiler",
                "Network"
            ],
            "answer": "AI Technique"
        },
        {
            "question": "Which learning uses labelled data?",
            "options": [
                "Supervised",
                "Unsupervised",
                "Reinforcement",
                "None"
            ],
            "answer": "Supervised"
        },
        {
            "question": "Which of these is an ML task?",
            "options": [
                "Classification",
                "Typing",
                "Painting",
                "Printing"
            ],
            "answer": "Classification"
        }
    ]

    return {
        "filename": file.filename,
        "total_questions": len(quiz),
        "quiz": quiz
    }