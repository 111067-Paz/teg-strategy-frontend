import { Pais } from './Pais';
import { Jugador } from './Jugador';
import { Tarjeta } from './Tarjeta';
/**
 * Representa una acción realizada por un jugador durante la partida.
 * Puede ser un ataque, un traslado de ejércitos o la obtención de una tarjeta.
 * Cada movimiento queda registrado con información relevante para el historial de la partida.
 * */

export class Movimiento {
  /**
   * Identificador único del movimiento.
   */
  id: number;

  /**
   * Tipo de movimiento realizado (por ejemplo: "ATAQUE", "REAGRUPAR", "SOLICITAR_TARJETA", etc.).
   */
  tipoMovimiento: string;

  /**
   * Objeto del país desde el cual se realiza el movimiento.
   */
  paisJugador: Pais;

  /**
   * Objeto del país que recibe el ataque o al que se trasladan tropas.
   * Puede ser null si no aplica.
   */
  paisAtacado: Pais | null;

  /**
   * Jugador que realizó el movimiento.
   */
  jugador: Jugador;

  /**
   * Fecha y hora en que se efectuó el movimiento.
   */
  fechaHora: Date;

  /**
   * Cantidad de tropas utilizadas durante el movimiento.
   */
  tropasInvolucradas: number;

  /**
   * Lista de tarjetas obtenidas como resultado del movimiento. Puede estar vacía.
   */
  tarjetas: Tarjeta[];

  /**
   * Constructor vacío y completo (equivale a @NoArgsConstructor + @AllArgsConstructor).
   */
  constructor(
    id: number = 0,
    tipoMovimiento: string = '',
    paisJugador: Pais = new Pais(),
    paisAtacado: Pais | null = null,
    jugador: Jugador = new Jugador(),
    fechaHora: Date = new Date(),
    tropasInvolucradas: number = 0,
    tarjetas: Tarjeta[] = []
  ) {
    this.id = id;
    this.tipoMovimiento = tipoMovimiento;
    this.paisJugador = paisJugador;
    this.paisAtacado = paisAtacado;
    this.jugador = jugador;
    this.fechaHora = fechaHora;
    this.tropasInvolucradas = tropasInvolucradas;
    this.tarjetas = tarjetas;
  }

  /**
   * Valida si el movimiento cumple con las reglas del juego.
   * @returns true si el movimiento es válido, false en caso contrario.
   */
  esValido(): boolean {
    return false;
  }
}
