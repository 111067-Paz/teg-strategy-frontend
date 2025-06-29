import {Jugador} from './JugadorDto';
import {Color} from './Color';
import {Pais} from '../interfaces/PaisDto';
import {Tarjeta} from './Tarjeta';
import {Objetivo} from './Objetivo';

/**
 * Representa un bot que extiende la clase {@link Jugador}, heredando sus métodos y atributos.
 * Esta clase maneja la lógica específica del comportamiento de un jugador controlado por la computadora.
 */
export class Bot extends Jugador {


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

  /**
   * Este metodo realiza la lógica de los movimientos estratégicos que deben cumplir las tropas del bot para atacar a otro país.
   */
  override atacar = (): void => {
    // Lógica del bot para atacar
  };

  /**
   * Este metodo implementa la lógica para reorganizar las tropas del bot moviéndolas entre sus países.
   */
  override reagrupar = (): void => {
    // Lógica del bot para reagrupar
  };

  /**
   * Este metodo implementa la lógica que debe cumplir el bot para poder agregar nuevos ejércitos a los países.
   */
  override agregarEjercito = (): void => {
    // Lógica del bot para agregar ejércitos
  };

  /**
   * Este metodo implementa la lógica que debe cumplir el bot para poder obtener una tarjeta durante su turno o la solicita.
   */
  override solicitarTarjeta = (): void => {
    // Lógica del bot para solicitar tarjeta
  };

  /**
   * Este metodo implementa la lógica que debe cumplir el bot para poder canjear tarjetas de países por ejércitos.
   */
  override canjearTarjetas = (): void => {
    // Lógica del bot para canjear tarjetas
  };

  /**
   * Este metodo implementa la lógica que debe cumplir el bot para poder finalizar el turno y pasa el turno al siguiente jugador.
   */
  override pasarTurno = (): void => {
    // Lógica del bot para pasar el turno
  };

  /**
   * Este metodo implementa la lógica que debe cumplir el bot para poder abandonar la partida, liberando sus territorios y tropas.
   */
  override abandonarPartida = (): void => {
    // Lógica del bot para abandonar la partida
  };

  /**
   * Este metodo implementa la lógica que debe cumplir el bot para poder realizar la acción de lanzar los dados.
   */
  override arrojarDados = (): void => {
    // Lógica del bot para arrojar dados
  };
}
