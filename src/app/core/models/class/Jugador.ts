import {Color} from './Color';
import {Pais} from './Pais';
import {Tarjeta} from './Tarjeta';
import {Objetivo} from './Objetivo';
import {IJugador} from '../interfaces/IJugador';


/**
 * Clase abstracta que representa a un jugador en el juego. Los jugadores pueden ser
 * personas o bots. La clase también define métodos para realizar operaciones como
 * atacar, reagrupar o agregar ejércitos, y pasar su turno en el juego.
 */
export abstract class Jugador implements IJugador{

  /**
   * Representa el ID de un jugador.
   */
   idJugador: number;

  /**
   * Representa el nombre que tendrá un jugador.
   */
   nombre: string;

  /**
   * Representa el tipo de color que tendrá un jugador en la partida.
   */
   color: Color;

  /**
   * Representa una Lista de los países que el jugador controla.
   */
   paises: Pais[];

  /**
   * Representa una lista de las tarjetas que posee un jugador.
   */
   tarjetas: Tarjeta[];

  /**
   * Representa el objetivo que debe cumplir el jugador para poder ganar.
   */
   objetivo: Objetivo;

  /**
   * Atributo que nos indica si el jugador todavía está jugando una partida o ya perdió.
   */
   activo: boolean;

  constructor(
    idJugador: number,
    nombre: string,
    color: Color,
    paises: Pais[],
    tarjetas: Tarjeta[],
    objetivo: Objetivo,
    activo: boolean
  ) {
    this.idJugador = idJugador;
    this.nombre = nombre;
    this.color = color;
    this.paises = paises;
    this.tarjetas = tarjetas;
    this.objetivo = objetivo;
    this.activo = activo;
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
