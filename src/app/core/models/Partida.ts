
import {Estado} from './Estado';
import {JugadorResumenDto} from './partidaResponse.dto';
import {UsuarioResponseDto} from './Usuario';


export interface PartidaDto {
  id: number;
  nombre: string;
  estado: Estado;
  token: string;
  vueltas: number;
  turnoActual: string;
  usuarioCreador: UsuarioResponseDto;
  fechaCreada: string;
  jugadores: JugadorResumenDto[];
}

