import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {TarjetaObjetivoDto} from '../models/TarjetaObjetivoDto';

@Injectable({
  providedIn: 'root'
})
export class JugadorService {

  private readonly API = 'http://localhost:8080/jugador';

  private http = inject(HttpClient);

  getObjetivoSecreto(id: number): Observable<TarjetaObjetivoDto> {
    return this.http.get<TarjetaObjetivoDto>(`${this.API}/${id}/mostrarObjetivo`);
  }

  abandonarPartida(jugadorId: number) {
    return this.http.post<void>(`${this.API}/${jugadorId}/abandonarPartida`, null);
  }
}
