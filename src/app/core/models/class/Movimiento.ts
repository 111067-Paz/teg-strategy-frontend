import { PaisDto } from '../interfaces/PaisDto';
import {JugadorDto} from './JugadorDto';
import { Tarjeta } from './Tarjeta';

export interface Movimiento {

  id: number;
  tipoMovimiento: string;
  paisJugador: PaisDto;
  paisAtacado: PaisDto | null;
  jugador: JugadorDto;

  fechaHora: Date;

  tropasInvolucradas: number;

  tarjetas: Tarjeta[];


}
