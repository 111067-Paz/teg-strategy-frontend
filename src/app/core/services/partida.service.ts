import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable} from 'rxjs';
import {Partida} from '../models/class/Partida';

@Injectable({
  providedIn: 'root'
})
export class PartidaService {
  private apiUrl = `http://localhost:8080/api/partidas`;

  constructor(private http: HttpClient) {}

  getPartida(id: number): Observable<Partida> {
    return this.http.get<Partida>(`${this.apiUrl}/${id}`);
  }
}
