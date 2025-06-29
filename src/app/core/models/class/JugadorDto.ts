import {Color} from './Color';
import {PaisDto} from '../interfaces/PaisDto';
import {Tarjeta} from './Tarjeta';
import {Objetivo} from './Objetivo';
import {IJugador} from '../interfaces/IJugador';
import {ColorDto} from '../interfaces/partidaResponse.dto';

export interface TarjetaObjetivoDto {
  id: number;
  descripcion: string;
}

class TarjetaPaisesDto {
}

export interface JugadorDto {


  idJugador: number;
  nombre: string;
  color: ColorDto;
  paises: PaisDto[];
  tarjetas: TarjetaPaisesDto[];
  objetivo: TarjetaObjetivoDto;
  activo: boolean;
}
