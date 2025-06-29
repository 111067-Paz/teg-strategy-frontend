import {ColorDto} from './Color';
import {PaisDto} from './PaisDto';
import {TarjetaPaisDto} from './TarjetaPaisDto';
import {TarjetaObjetivoDto} from './Objetivo';

export interface JugadorDto {
  idJugador: number;
  nombre: string;
  color: ColorDto;
  paises: PaisDto[];
  tarjetas: TarjetaPaisDto[];
  objetivo: TarjetaObjetivoDto;
  activo: boolean;
}
