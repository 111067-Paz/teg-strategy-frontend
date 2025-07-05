import {Injectable} from '@angular/core';
import {PartidaDto} from '../models/Partida';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  /**
   * Usuario
   */
  getUserId() {
    const userId = localStorage.getItem('userId');
    if (userId && !isNaN(Number(userId))) {
      return Number(userId);
    }
    console.log("No se encontro el id del usuario",userId)
    return null;

  }

  setJugadorId(jugadorId: number) {
    localStorage.setItem('jugadorId', jugadorId.toString());
  }

  getJugadorId() {
    const jugadorId = localStorage.getItem('jugadorId');
    if (jugadorId && !isNaN(Number(jugadorId))) {
      return Number(jugadorId);
    }
    console.log("No se encontro el id del jugador",jugadorId)
    return null;
  }

  setUserId(userId: number) {
    localStorage.setItem('userId', userId.toString());
  }

  logout() {
    localStorage.clear();
  }

  /**
   * Token
   */
  setToken(token: string) {
    localStorage.setItem('token', token.toString());
  }
  getToken() {
    const token = localStorage.getItem('token');
    if (token) {
      return token;
    }
    console.log("No se encontro el id del usuario")
    return null;
  }


  /**
   * Partida
   */
  getCurrentPartida() {
    const partida = localStorage.getItem('currentPartida');
    if (partida) {
      return JSON.parse(partida) as PartidaDto;
    }
    console.log("No se encontro el id del usuario");
    return null;
  }

  setCurrentPartida(partida:  PartidaDto ): void {
    localStorage.setItem('currentPartida', JSON.stringify(partida));
  }
  setCurrentPartida2(partida: Observable<PartidaDto>): void {
    localStorage.setItem('currentPartida', JSON.stringify(partida));
  }


}
