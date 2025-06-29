import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {PaisDto} from '../models/PaisDto';

@Injectable({ providedIn: 'root' })
export class PaisService {

  private readonly API = 'http://localhost:8080/pais';

  private http = inject(HttpClient);

  listarPaises(): Observable<PaisDto[]> {
    return this.http.get<PaisDto[]>(this.API);
  }

  buscarPorId(id: number): Observable<PaisDto> {
    return this.http.get<PaisDto>(`${this.API}/${id}`);
  }

  obtenerPaisPorJugador(idJugador: number): Observable<PaisDto> {
    return this.http.get<PaisDto>(`${this.API}/jugador/${idJugador}`);
  }

  actualizarPais(paisDto: PaisDto): Observable<PaisDto> {
    return this.http.put<PaisDto>(`${this.API}/actualizar`,paisDto);
  }

}
