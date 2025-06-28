
import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {BehaviorSubject, Observable} from 'rxjs';
import {Partida, PartidaDto} from '../models/class/Partida';
import {PartidaResponseDto} from '../models/interfaces/partidaResponse.dto';

@Injectable({
  providedIn: 'root'
})
export class PartidaService {
  private apiUrl = 'http://localhost:8080/partida';

  private http = inject(HttpClient)

  currentPlayer$ = new BehaviorSubject<string>('Jugador 1');
  abandonarPartida() { /* todo llama al backend y limpia estado */ }

  getPartida(id: number): Observable<Partida> {
    return this.http.get<Partida>(`${this.apiUrl}/${id}`);
  }
  obtenerPartidas() : Observable<PartidaResponseDto[]> {
    return this.http.get<PartidaResponseDto[]>(this.apiUrl+"/partidasDto");
  }
  unirseAPartida(token: string, userId: number): Observable<PartidaDto> {
    const url    = this.apiUrl + '/' + token + '/unirse';
    const params = new HttpParams().set('idUsuario', userId.toString());
    return this.http.post<PartidaDto>(url, null, { params });
  }
}
