import {ContinenteDto} from './ContinenteDto';

export interface MapaDto {
  id_mapa: number;
  nombre: string;
  continentes: ContinenteDto[];
}
