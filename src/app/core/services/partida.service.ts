
import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {BehaviorSubject, Observable} from 'rxjs';
import {PartidaDto} from '../models/Partida';
import {CrearPartidaDto, PartidaResponseDto} from '../models/PartidaDtos';
import {EstadoDto} from '../models/Estado';

@Injectable({
  providedIn: 'root'
})
export class PartidaService {
  private apiUrl = ' https://anne-bacteria-march-kai.trycloudflare.com/partida';

  private http = inject(HttpClient)

  currentPlayer$ = new BehaviorSubject<string>('Jugador 1');

  jugarTurno(idPartida: number): Observable<PartidaDto> {
    return this.http.post<PartidaDto>(`${this.apiUrl}/${idPartida}/jugar-turno`, {});
  }

  getPartida(id: number): Observable<PartidaDto> {
    return this.http.get<PartidaDto>(`${this.apiUrl}/${id}`);
  }
  obtenerPartidas() : Observable<PartidaDto[]> {
    return this.http.get<PartidaDto[]>(this.apiUrl+"/partidasDto");
  }
  unirseAPartida(token: string, userId: number): Observable<PartidaDto> {
    const url    = this.apiUrl + '/' + token + '/unirse';
    const params = new HttpParams().set('idUsuario', userId.toString());
    return this.http.post<PartidaDto>(url, null, { params });
  }

  crearPartida(crearPartida:CrearPartidaDto){//espera
    return this.http.post<PartidaDto>(this.apiUrl+"/crear",crearPartida)//regresa
  }
  iniciarPartida(id: number): Observable<PartidaDto> {
    return this.http.post<PartidaDto>(`${this.apiUrl}/${id}/iniciar`, null);
  }
  obtenerPartidaPorId(idPartida: number) {
    return this.http.get<PartidaDto>(`${this.apiUrl}/${idPartida}`);
  }

  getEstadoPartida(idPartida: number): Observable<EstadoDto>{
    return this.http.get<EstadoDto>(`${this.apiUrl}/${idPartida}/estado`);
  }

  pausarPartida(id: number): Observable<PartidaDto> {
    return this.http.post<PartidaDto>(`${this.apiUrl}/${id}/pausar`, null);
  }

  reanudarPartida(id: number): Observable<PartidaDto> {
    return this.http.post<PartidaDto>(`${this.apiUrl}/${id}/reanudar`, null);
  }

  guardarPartida(id: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${id}/guardar`, null);
  }

  cambiarTurno(id: number): Observable<PartidaDto> {
    return this.http.post<PartidaDto>(`${this.apiUrl}/${id}/cambiar-turno`, null);
  }

  finalizarPartida(id: number, idUser: number): Observable<PartidaDto> {
    const params = new HttpParams()
      .set('idUser', idUser.toString());
    return this.http.post<PartidaDto>(`${this.apiUrl}/${id}/finalizar`, null, { params });
  }

  getAllPartidasForUser(id: number): Observable<PartidaResponseDto[]> {
    return this.http.get<PartidaResponseDto[]>(`${this.apiUrl}/usuarios/${id}/partidas`);
  }
}
