import {ContinenteDto} from './ContinenteDto';
import {PaisResumenDto} from './PaisResumenDto';
import {JugadorPartidaDto} from './JugadorDto';

export interface PaisDto {
  id: number;
  nombre: string;
  ejercitos: number;
  continente: ContinenteDto;
  jugador: JugadorPartidaDto;
  paisesLimitrofes: PaisResumenDto[];

}

