
import {Estado, EstadoDto} from './Estado';
import { Jugador } from './JugadorDto';
import { Movimiento } from './Movimiento';
import {JugadorResumenDto} from '../interfaces/partidaResponse.dto';
import {UsuarioResponseDto} from './Usuario';


export interface PartidaDto {
  id: number;
  nombre: string;
  estado: EstadoDto;
  token: string;
  vueltas: number;
  turnoActual: string;
  usuarioCreador: UsuarioResponseDto;
  fechaCreada: string;
  jugadores: JugadorResumenDto[];
}

/**
 * Representa una partida del juego.
 */
export class Partida {
  /**
   *
   * Identificador de la partida.
   */
  id: number;

  /**
   * Estado actual de la partida.
   */
  estado: Estado;

  /**
   * Contador de vueltas.
   */
  vueltas: number;

  /**
   * Lista de jugadores que participan en la partida.
   */
  jugadores: Jugador[];

  /**
   * Jugador que se encuentra en el turno actual.
   */
  turno_actual: Jugador;

  /**
   * Historial de movimientos realizados en la partida.
   */
  historial: Movimiento[];

  constructor(
    id: number,
    estado: Estado,
    vueltas: number,
    jugadores: Jugador[],
    turno_actual: Jugador,
    historial: Movimiento[]
  ) {
    this.id = id;
    this.estado = estado;
    this.vueltas = vueltas;
    this.jugadores = jugadores;
    this.turno_actual = turno_actual;
    this.historial = historial;
  }

  /**
   * Inicia una nueva partida. Configura el estado inicial y reparte las cartas a los jugadores.
   */
  iniciar(): void {

  }

  /**
   * Guarda el estado actual de la partida.
   */
  guardar(): void {

  }

  /**
   * Pausa la partida actual, conservando el estado del juego.
   */
  pausar(): void {

  }

  /**
   * Reanuda una partida previamente pausada.
   */
  reanudar(): void {

  }

  /**
   * Cambia el turno al siguiente jugador.
   */
  cambiarTurno(): void {

  }

  /**
   * Cuenta cuántas vueltas van en la partida.
   */
  contarVueltas(): void {

  }

  /**
   * Finaliza la partida, determina al ganador y actualiza el estado.
   */
  finalizar(): void {

  }

  /**
   * Compara los dados entre el jugador atacante y el defensor.
   */
  compararDados(): void {

  }

  /**
   * Muestra el historial de movimientos realizados durante la partida.
   */
  verHistorial(): void {

  }
}
