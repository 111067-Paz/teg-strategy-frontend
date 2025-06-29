import { ContinenteDto } from './ContinenteDto';
import {JugadorDto} from './JugadorDto';

export interface PaisDto {

  id: number;
  nombre: string;
  ejercitos: number;
  continente: ContinenteDto;
  paisesLimitrofes: PaisDto[];
  jugador: JugadorDto;

}
