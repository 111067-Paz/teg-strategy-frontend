/**
 * Esta clase representa a los objetivos. En la partida, se asigna un objetivo particular y secreto por jugador.
 */
export class Objetivo {
  /**
   * Identificador único del objetivo.
   */
  public id: number;

  /**
   * Explicación del objetivo que el jugador debe cumplir.
   */
  public descripcion: string;

  constructor(id: number, descripcion: string) {
    this.id = id;
    this.descripcion = descripcion;
  }

}
