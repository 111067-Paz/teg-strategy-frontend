
import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {BehaviorSubject, Observable} from 'rxjs';
import {PartidaDto} from '../models/Partida';
import {CrearPartidaDto, PartidaResponseDto} from '../models/partidaResponse.dto';
import {EstadoDto} from '../models/Estado';

@Injectable({
  providedIn: 'root'
})
export class PartidaService {
  private apiUrl = 'http://localhost:8080/partida';

  private http = inject(HttpClient)

  currentPlayer$ = new BehaviorSubject<string>('Jugador 1');

  getPartida(id: number): Observable<PartidaDto> {
    return this.http.get<PartidaDto>(`${this.apiUrl}/${id}`);
  }
  obtenerPartidas() : Observable<PartidaResponseDto[]> {
    return this.http.get<PartidaResponseDto[]>(this.apiUrl+"/partidasDto");
  }
  unirseAPartida(token: string, userId: number): Observable<PartidaDto> {
    const url    = this.apiUrl + '/' + token + '/unirse';
    const params = new HttpParams().set('idUsuario', userId.toString());
    return this.http.post<PartidaDto>(url, null, { params });
  }

  crearPartida(crearPartida:CrearPartidaDto){//espera
    return this.http.post<PartidaDto>(this.apiUrl+"/crear",crearPartida)//regresa
  }
  iniciarPartida(id: number): Observable<PartidaResponseDto> {
    return this.http.post<PartidaResponseDto>(`${this.apiUrl}/${id}/iniciar`, null);
  }
  obtenerPartidaPorId(idPartida: number) {
    return this.http.get<PartidaResponseDto>(`${this.apiUrl}/${idPartida}`);
  }

  getEstadoPartida(idPartida: number){
    return this.http.get<EstadoDto>(`${this.apiUrl}/${idPartida}/estado`);
  }
}
