

import { ContinenteDto } from './Continente';

export interface PaisDto {

  id: number;
  nombre: string;
  ejercitos: number;
  continente: ContinenteDto;

}
