

import { Continente } from './Continente';

/**
 * La clase `Pais` representa los distintos países del mapa en el juego TEG.
 * Cada país pertenece a un continente, puede estar ocupado por un jugador
 * y tener una determinada cantidad de ejércitos.
 */

export class Pais {
  /**
   * Identificador único del país.
   */
  id: number;

  /**
   * Nombre del país (hasta 50 caracteres).
   */
  nombre: string;

  /**
   * Cantidad de ejércitos que actualmente ocupan el país.
   */
  ejercitos: number;

  /**
   * Continente al que pertenece el país.
   */
  continente: Continente;

  /**
   * Constructor vacío y completo (equivale a @NoArgsConstructor + @AllArgsConstructor).
   */
  constructor(
    id: number = 0,
    nombre: string = '',
    ejercitos: number = 0,
    continente: Continente = new Continente()
  ) {
    this.id = id;
    this.nombre = nombre;
    this.ejercitos = ejercitos;
    this.continente = continente;
  }

  /**
   * Verifica si el país ha quedado sin ejércitos y debe ser transferido.
   */
  esConquistado(): boolean {
    return false;
  }

  /**
   * Agrega un ejército (o la lógica que requieras) al país.
   */
  sumarEjercito(): void {
  }

  /**
   * Quita un ejército (o la lógica que requieras) del país.
   */
  restarEjercito(): void {
  }
}
