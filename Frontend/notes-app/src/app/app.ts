import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NotesService } from './notes.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  title: string = 'Notes App';
  noteText: string = '';
  notes: string[] = [];

  constructor(private notesService: NotesService) {}

  ngOnInit(): void {
    this.loadNotes();
  }

  loadNotes(): void {
    this.notesService.getNotes().subscribe(data => {
      this.notes = data;
    });
  }

  addNote(): void {
    if (this.noteText.trim() === '') return;

    this.notesService.addNote(this.noteText).subscribe(() => {
      this.noteText = '';
      this.loadNotes();
    });
  }

  deleteNote(index: number): void {
    this.notesService.deleteNote(index).subscribe(() => {
      this.loadNotes();
    });
  }
}
