import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotesService {

  private API_URL = 'http://localhost:8000'; // FastAPI OR Django

  constructor(private http: HttpClient) {}

  getNotes(): Observable<string[]> {
    return this.http.get<string[]>(`${this.API_URL}/notes`);
  }

  addNote(note: string): Observable<void> {
    return this.http.post<void>(`${this.API_URL}/notes`, { note });
  }

  deleteNote(index: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/notes/${index}`);
  }
}
