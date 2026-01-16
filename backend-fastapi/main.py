from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_methods=["*"],
    allow_headers=["*"],
)

notes: list[str] = []

class NoteIn(BaseModel):
    note: str

@app.get("/notes")
def get_notes():
    return notes

@app.post("/notes")
def add_note(data: NoteIn):
    notes.append(data.note)

@app.delete("/notes/{index}")
def delete_note(index: int):
    if 0 <= index < len(notes):
        notes.pop(index)
