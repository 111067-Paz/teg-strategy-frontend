import {UsuarioResponseDto} from './Usuario';
import {JugadorPartidaDto} from './JugadorDto';
import {EstadoPartida} from './Estado';


export interface PartidaDto {
  id: number;
  nombre: string;
  estado: EstadoPartida;
  token: string;
  vueltas: number;
  turnoActual: JugadorPartidaDto;
  usuarioCreador: UsuarioResponseDto;
  fechaCreada: number[];
  fechaActualizada: number[];
  jugadores: JugadorPartidaDto[];
}

