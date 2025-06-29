import {Injectable} from '@angular/core';
import {PartidaDto} from '../models/Partida';
import {map, Observable, of} from 'rxjs';
import {PartidaResponseDto} from '../models/partidaResponse.dto';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  /**
   * Usuario
   */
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
   * Token
   */
  setToken(token: string) {
    localStorage.setItem('userId', token.toString());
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

}
