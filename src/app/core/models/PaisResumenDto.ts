import {JugadorPartidaDto} from './JugadorDto';

export interface PaisResumenDto {
  id: number;
  nombre: string;
  ejercito: string;
  jugador: JugadorPartidaDto[];
}
