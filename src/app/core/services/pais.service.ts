import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {PaisDto} from '../models/PaisDto';
import {PaisJugadorDto} from '../models/PaisJugadorDto';
import {PaisResumenDto} from '../models/PaisResumenDto';

@Injectable({ providedIn: 'root' })
export class PaisService {

  private readonly API = 'https://retired-requesting-maldives-truly.trycloudflare.com/pais';

  private http = inject(HttpClient);

  listarPaises(): Observable<PaisDto[]> {
    return this.http.get<PaisDto[]>(this.API);
  }

  buscarPorId(id: number): Observable<PaisDto> {
    return this.http.get<PaisDto>(`${this.API}/${id}`);
  }

  obtenerPaisPorJugador(idJugador: number): Observable<PaisJugadorDto> {
    return this.http.get<PaisJugadorDto>(`${this.API}/jugador/${idJugador}`);
  }

  actualizarPais(paisDto: PaisDto): Observable<PaisResumenDto> {
    return this.http.put<PaisResumenDto>(`${this.API}/actualizar`,paisDto);
  }

  buscarLimitrofesById(id: number): Observable<PaisResumenDto[]> {
    return this.http.get<PaisResumenDto[]>(`${this.API}/${id}/limitrofes`);
  }
}
