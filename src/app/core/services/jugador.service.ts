import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {TarjetaObjetivoDto} from '../models/TarjetaObjetivoDto';
import {TarjetaPaisDto} from '../models/TarjetaPaisDto';
import {JugadorPartidaDto} from '../models/JugadorDto';

@Injectable({
  providedIn: 'root'
})
export class JugadorService {

  private readonly API = 'http://localhost:8080/jugador';

  private http = inject(HttpClient);

  getObjetivoSecreto(id: number): Observable<TarjetaObjetivoDto> {
    return this.http.get<TarjetaObjetivoDto>(`${this.API}/${id}/mostrarObjetivo`);
  }

  abandonarPartida(jugadorId: number, partidaId: number): Observable<void> {
    return this.http.patch<void>(`${this.API}/${jugadorId}/abandonarPartida/${partidaId}`, null);
  }

  finalizarTurno(jugadorId: number): Observable<void> {
    return this.http.post<void>(`${this.API}/${jugadorId}/finalizar-turno`, null);
  }

  atacar(jugadorId: number, idPaisOrigen: number, idPaisDestino: number, ejercitoAtaque: number, idJugadorDefensor: number): Observable<void> {
    const params = new HttpParams()
      .set('idPaisOrigen', idPaisOrigen.toString())
      .set('idPaisDestino', idPaisDestino.toString())
      .set('ejercitoAtaque', ejercitoAtaque.toString())
      .set('idJugadorDefensor', idJugadorDefensor.toString());
    return this.http.post<void>(`${this.API}/${jugadorId}/atacar`, null, { params });
  }

  reagrupar(jugadorId: number, idPaisOrigen: number, idPaisDestino: number, cantidadEjercitos: number): Observable<void> {
    const params = new HttpParams()
      .set('idPaisOrigen', idPaisOrigen.toString())
      .set('idPaisDestino', idPaisDestino.toString())
      .set('cantidadEjercitos', cantidadEjercitos.toString());
    return this.http.post<void>(`${this.API}/${jugadorId}/reagrupar`, null, { params });
  }

  agregarEjercito(jugadorId: number, idPais: number, cantEjercitos: number): Observable<number> {
    const params = new HttpParams()
      .set('idPais', idPais.toString())
      .set('cantEjercitos', cantEjercitos.toString());
    return this.http.post<number>(`${this.API}/${jugadorId}/agregar-ejercito`, null, { params });
  }

  solicitarTarjeta(jugadorId: number): Observable<TarjetaPaisDto> {
    return this.http.post<TarjetaPaisDto>(`${this.API}/${jugadorId}/solicitar-tarjeta`, null);
  }

  canjearTarjetas(jugadorId: number, idPaisRefuerzo: number): Observable<void> {
    const params = new HttpParams()
      .set('idPaisRefuerzo', idPaisRefuerzo.toString());
    return this.http.post<void>(`${this.API}/${jugadorId}/canjear-tarjetas`, null, { params });
  }

  getById(id: number): Observable<JugadorPartidaDto>{
    return this.http.get<JugadorPartidaDto>(`${this.API}/${id}`);
  }

  /**
   * Consulta la cantidad de ejércitos a agregar para el jugador humano en la partida.
   */
  getEjercitosAAgregar(idJugador: number, idPartida: number): Observable<number> {
    const url = `${this.API}/${idJugador}/partida/${idPartida}/ejercitos-a-agregar`;
    return this.http.get<number>(url);
  }
}
