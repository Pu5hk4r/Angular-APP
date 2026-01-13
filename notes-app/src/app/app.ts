import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title: string = 'Notes App';

  noteText: string = '';
  notes: string[] = [];

  addNote(): void {
    if (this.noteText.trim() === '') {
      return;
    }

    this.notes.push(this.noteText);
    this.noteText = '';
  }

  deleteNote(index:number):void{
    this.notes.splice(index,1);
  }
}
