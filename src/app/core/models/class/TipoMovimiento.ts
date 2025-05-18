/**
 * Esta clase representa los tipos de movimientos que puede realizar un jugador.
 */
export class TipoMovimiento {
  /**
   * Identificador único de los tipos de movimientos.
   */
  id: number;

  /**
   * Representa el nombre del movimiento que se puede realizar.
   */
  descripcion: string;

  constructor(id: number, descripcion: string) {
    this.id = id;
    this.descripcion = descripcion;
  }
}
