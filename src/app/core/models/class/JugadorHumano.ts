import {Jugador} from './JugadorDto';
import {Color} from './Color';
import {Pais} from '../interfaces/PaisDto';
import {Tarjeta} from './Tarjeta';
import {Objetivo} from './Objetivo';

/**
 * Representa un jugador real que extiende la clase {@link Jugador}, heredando sus métodos y atributos.
 * Esta clase maneja la lógica específica del comportamiento de un jugador real en la partida.
 */
export class JugadorHumano extends Jugador {
  /**
   * Representa el constructor de jugador con parámetros, heredados de la clase Jugador.
   */
  constructor(
    idJugador: number,
    nombre: string,
    color: Color,
    paises: Pais[],
    tarjetas: Tarjeta[],
    objetivo: Objetivo,
    activo: boolean
  ) {
    super(idJugador, nombre, color, paises, tarjetas, objetivo, activo);
  }

  atacar(): void {
    // Este método realiza los movimientos estratégicos de las tropas para atacar a otro pais.
  }

  reagrupar(): void {
    // Este método reorganiza las tropas del jugador moviéndolas entre sus países.
  }

  agregarEjercito(): void {
    // Este método agrega nuevos ejércitos a los países del jugador.
  }

  solicitarTarjeta(): void {
    // Este método obtiene una tarjeta durante su turno o la solicita.
  }

  canjearTarjetas(): void {
    // Este método canje tarjetas de países por ejércitos.
  }

  pasarTurno(): void {
    // Este método finaliza el turno del jugador y pasa el turno al siguiente jugador.
  }

  abandonarPartida(): void {
    // Este método hace que el jugador abandone la partida, liberando sus territorios y tropas.
  }

  arrojarDados(): void {
    // Este método realiza la acción de lanzar los dados.
  }
}
