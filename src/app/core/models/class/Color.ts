/**
 * Esta clase representa a los tipos de colores que pueden tener un Jugador o un Bot.
 */
export class Color {
  /**
   * Identificador único del color.
   */
  private _id: number;
  /**
   * Representa el nombre del Color.
   */
  private _descripcion: string;

  get id(): number {
    return this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  get descripcion(): string {
    return this._descripcion;
  }

  set descripcion(value: string) {
    this._descripcion = value;
  }

  constructor(id: number, descripcion: string) {
    this._id = id;
    this._descripcion = descripcion;
  }
}
