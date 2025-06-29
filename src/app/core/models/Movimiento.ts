import { PaisDto } from './PaisDto';
import {JugadorDto} from './JugadorDto';
import { TarjetaDto } from './Tarjeta';

export interface Movimiento {

  id: number;
  tipoMovimiento: string;
  paisJugador: PaisDto;
  paisAtacado: PaisDto | null;
  jugador: JugadorDto;

  fechaHora: Date;

  tropasInvolucradas: number;

  tarjetas: TarjetaDto[];


}
