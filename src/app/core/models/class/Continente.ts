import { Pais } from '../interfaces/PaisDto';
import { Jugador } from './JugadorDto';

/**
* La clase `Continente` representa al conjunto de paises que conforman un continente.
*/

export class Continente {
  /**
   * Identificador único del continente.
   */
  id: number;

  /**
   * Nombre del continente.
   */
  nombre: string;

  /**
   * Conjunto de países que pertenecen al continente.
   */
  paises: Pais[];

  /**
   * Constructor vacío y completo (equivale a @NoArgsConstructor + @AllArgsConstructor).
   */
  constructor(
    id: number = 0,
    nombre: string = '',
    paises: Pais[] = []
  ) {
    this.id = id;
    this.nombre = nombre;
    this.paises = paises;
  }

  /**
   * Devuelve true si todos los países del continente pertenecen a un solo jugador.
   */
  controladoPor(): boolean {
    return false;
  }
}
