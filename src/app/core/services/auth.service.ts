import {Injectable} from '@angular/core';
import {PartidaDto} from '../models/class/Partida';
import {map, Observable, of} from 'rxjs';
import {PartidaResponseDto} from '../models/interfaces/partidaResponse.dto';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() {
  }

  getUserId() {
    const userId = localStorage.getItem('userId');
    if (userId) {
      return Number(userId);
    }
    console.log("No se encontro el id del usuario")
    return null;

  }

  setUserId(userId: number) {
    localStorage.setItem('userId', userId.toString());
  }

  logout() {
    localStorage.clear();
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

}
