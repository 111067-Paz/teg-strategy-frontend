import { Pais } from './Pais';

export class Tarjeta {
  /**
   * Identificador único de la tarjeta.
   */
  public id: number;

  /**
   * Descripción de la figura que contiene la carta.
   */
  public figura: string;

  /**
   * País que contiene la carta.
   */
  public pais: Pais;

  constructor(id: number, figura: string, pais: Pais) {
    this.id = id;
    this.figura = figura;
    this.pais = pais;
  }

}
