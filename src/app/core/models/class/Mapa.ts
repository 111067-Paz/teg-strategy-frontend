import { Pais } from '../interfaces/PaisDto';
import { Jugador } from './JugadorDto';

/**
 * La clase `Mapa` representa al conjunto de paises y continentes que forman el mapa.
 * Contiene un hashMap con los paises limitrofes de cada pais.
 */

export class Mapa {
  /**
   * Identificador único del mapa.
   */
  id: number;

  /**
   * Representa a un conjunto de países.
   */
  paises: Pais[];

  /**
   * Representa un país con la lista de sus países limítrofes.
   */
  fronteras: Map<Pais, Pais[]>;


  constructor(
    id: number = 0,
    paises: Pais[] = [],
    fronteras: Map<Pais, Pais[]> = new Map()
  ) {
    this.id = id;
    this.paises = paises;
    this.fronteras = fronteras;
  }

  /**
   * Este metodo obtiene un país.
   */
  obtenerPais(): Pais | undefined {
    return undefined;
  }

  /**
   * Este metodo valida si dos países son limítrofes.
   */
  sonLimitrofes(p1: Pais, p2: Pais): boolean {
    return false;
  }

  /**
   * Este metodo asigna un país a un jugador.
   */
  asignarPaisAJugador(pais: Pais, jugador: Jugador): void {
  }
}
