import {Color} from './Color';
import {Pais} from './Pais';
import {Tarjeta} from './Tarjeta';
import {Objetivo} from './Objetivo';
import {IJugador} from '../interfaces/IJugador';

export interface TarjetaObjetivoDto {
  id: number;
  descripcion: string;
}

/**
 * Clase abstracta que representa a un jugador en el juego. Los jugadores pueden ser
 * personas o bots. La clase también define métodos para realizar operaciones como
 * atacar, reagrupar o agregar ejércitos, y pasar su turno en el juego.
 */
export abstract class Jugador implements IJugador {

  /**
   * Representa el ID de un jugador.
   */
  private _idJugador: number;

  /**
   * Representa el nombre que tendrá un jugador.
   */
  private _nombre: string;

  /**
   * Representa el tipo de color que tendrá un jugador en la partida.
   */
  private _color: Color;

  /**
   * Representa una Lista de los países que el jugador controla.
   */
  private _paises: Pais[];

  /**
   * Representa una lista de las tarjetas que posee un jugador.
   */
  private _tarjetas: Tarjeta[];

  /**
   * Representa el objetivo que debe cumplir el jugador para poder ganar.
   */
  private _objetivo: Objetivo;

  /**
   * Atributo que nos indica si el jugador todavía está jugando una partida o ya perdió.
   */
  private _activo: boolean;

  constructor(
    idJugador: number,
    nombre: string,
    color: Color,
    paises: Pais[],
    tarjetas: Tarjeta[],
    objetivo: Objetivo,
    activo: boolean
  ) {
    this._idJugador = idJugador;
    this._nombre = nombre;
    this._color = color;
    this._paises = paises;
    this._tarjetas = tarjetas;
    this._objetivo = objetivo;
    this._activo = activo;
  }

//Getter and Setter
  get paises(): Pais[] {
    return this._paises;
  }

  set paises(value: Pais[]) {
    this._paises = value;
  }

  get idJugador(): number {
    return this._idJugador;
  }

  set idJugador(value: number) {
    this._idJugador = value;
  }

  get tarjetas(): Tarjeta[] {
    return this._tarjetas;
  }

  set tarjetas(value: Tarjeta[]) {
    this._tarjetas = value;
  }

  get objetivo(): Objetivo {
    return this._objetivo;
  }

  set objetivo(value: Objetivo) {
    this._objetivo = value;
  }

  get nombre(): string {
    return this._nombre;
  }

  get activo(): boolean {
    return this._activo;
  }

  set activo(value: boolean) {
    this._activo = value;
  }

  set nombre(value: string) {
    this._nombre = value;
  }

  get color(): Color {
    return this._color;
  }

  set color(value: Color) {
    this._color = value;
  }

  /**
   * Este metodo realiza los movimientos estratégicos de las tropas para atacar a otro pais.
   */
  abstract atacar(): void;

  /**
   * Este metodo reorganiza las tropas del jugador moviéndolas entre sus países.
   */
  abstract reagrupar(): void;

  /**
   * Este metodo agrega nuevos ejércitos a los países del jugador.
   */
  abstract agregarEjercito(): void;

  /**
   * Este metodo obtiene una tarjeta durante su turno o la solicita.
   */
  abstract solicitarTarjeta(): void;

  /**
   * Este metodo canje tarjetas de países por ejércitos.
   */
  abstract canjearTarjetas(): void;

  /**
   * Este metodo finaliza el turno del jugador y pasa el turno al siguiente jugador.
   */
  abstract pasarTurno(): void;

  /**
   * Este metodo hace que el jugador abandone la partida, liberando sus territorios y tropas.
   */
  abstract abandonarPartida(): void;

  /**
   * Este metodo realiza la acción de lanzar los dados.
   */
  abstract arrojarDados(): void;


}
