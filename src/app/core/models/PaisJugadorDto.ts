import {PaisResumenDto} from './PaisResumenDto';

export interface PaisJugadorDto {
  id: number;
  nombre: string;
  ejercitos: number;
  paisesLimitrofes: PaisResumenDto[];
}

export interface PaisPartidaDto {
  pais: PaisJugadorDto;
  idJugador: number;
}
