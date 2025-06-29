import {UsuarioResponseDto} from './Usuario';
import {JugadorPartidaDto} from './JugadorDto';
import {EstadoPartida} from './Estado';


export interface PartidaResponseDto {
  id: number;
  nombre: string;
  token: string;
  estado: EstadoPartida;
  usuarioCreador: UsuarioResponseDto;
  fechaCreada: number[];//todo revisar
  jugadores: JugadorPartidaDto[];
}


export interface CrearPartidaDto {
  nombre: string;
  contraBots: boolean;
  dificultadBot: string;
  cantidadBots: number;
  idUsuarioCreador: number;

}



