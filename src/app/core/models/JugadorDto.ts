import {ColorDto} from './Color';
import {PaisDto} from './PaisDto';
import {TarjetaPaisDto} from './TarjetaPaisDto';
import {TarjetaObjetivoDto} from './TarjetaObjetivoDto';
import {PaisJugadorDto, PaisPartidaDto} from './PaisJugadorDto';

export interface JugadorPartidaDto {
  idJugador: number;
  nombre: string;
  color: ColorDto;
  paises: PaisJugadorDto[];
  tarjetas: TarjetaPaisDto[];
  objetivo: TarjetaObjetivoDto;
  activo: boolean;
  esBot: boolean;
  ejercitosAAgregar: number;
  decision: boolean;
}

