import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {PartidaDto} from '../models/Partida';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GameManagmentService {



  private http = inject(HttpClient);

  finalizarYJugarTurnos(idJugador: number, idPartida: number): Observable<PartidaDto> {
    const url = `http://localhost:8080/gamer/jugarTurnos/${idJugador}/${idPartida}`;
    return this.http.post<PartidaDto>(url, null);
  }

}
