import {Color} from './Color';
import {PaisDto} from './PaisDto';
import {TarjetaDto} from './Tarjeta';
import {Objetivo} from './Objetivo';
import {ColorDto} from './partidaResponse.dto';

export interface TarjetaObjetivoDto {
  id: number;
  descripcion: string;
}

export interface JugadorDto {


  idJugador: number;
  nombre: string;
  color: ColorDto;
  paises: PaisDto[];
  tarjetas: TarjetaDto[];
  objetivo: TarjetaObjetivoDto;
  activo: boolean;
}
