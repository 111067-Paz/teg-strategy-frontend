import {PaisResumenDto} from './PaisResumenDto';

export interface PaisJugadorDto {
  id: number;
  nombre: string;
  ejercitos: number;
  idJugador: number;
}

export interface PaisPartidaDto {
  pais: PaisJugadorDto;
  id: number;
}
