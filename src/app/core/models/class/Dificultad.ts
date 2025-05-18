/**
 * Esta clase representa los tipos de dificultades que puede haber.
 */
export class Dificultad {
  /**
   * Identificador único de la dificultad (privado).
   */
  private _id: number;

  /**
   * Representa el tipo de dificultad (privado).
   */
  private _descripcion: string;

  /**
   * Constructor de la clase Dificultad.
   * Permite crear instancias con o sin argumentos.
   * @param id Identificador único de la dificultad.
   * @param descripcion Tipo de dificultad.
   */
  constructor(id: number, descripcion: string) {
    this._id = id;
    this._descripcion = descripcion;
  }

  /**
   * Getter para el identificador de la dificultad.
   */
  public get id(): number {
    return this._id;
  }

  /**
   * Setter para el identificador de la dificultad.
   */
  public set id(value: number) {
    this._id = value;
  }

  /**
   * Getter para la descripción de la dificultad.
   */
  public get descripcion(): string {
    return this._descripcion;
  }

  /**
   * Setter para la descripción de la dificultad.
   */
  public set descripcion(value: string) {
    this._descripcion = value;
  }
}
