import {UsuarioResponseDto} from '../class/Usuario';


export interface EstadoDto {
  id: number;
  descripcion: string;
}

export interface ColorDto {
  id: number;
  descripcion: string;
}

export interface JugadorResumenDto {
  nombre: string;
  color: ColorDto | null;
  esBot: boolean;
  activo: boolean;
}

export interface PartidaResponseDto {
  id: number;
  nombre: string;
  token: string;
  estado: EstadoPartida;
  usuarioCreador: UsuarioResponseDto;
  fechaCreada: number[];
  jugadores: JugadorResumenDto[];
}

export interface CrearPartidaDto {
  nombre: string;
  contraBots: boolean;
  dificultadBot: string;
  cantidadBots: number;
  idUsuarioCreador: number;

}

export type EstadoPartida = "CREADA" |
  "INICIADA" |
  "PRIMERA_RONDA" |
  "SEGUNDA_RONDA" |
  "INICIO_HOSTILIDADES" |
  "EN_CURSO" |
  "PAUSADA" |
  "FINALIZADA";


export interface PartidaDto {
  id: number;
  nombre: string;
  estado: EstadoPartida;
  token: string;//todo: REVISAR COMO MANEJAR UUID
  vueltas: number;
  turnoActual: string;
  usuarioCreador: UsuarioResponseDto;
  fechaCreada: string;
  fechaActualizada: string;
  jugadores: JugadorResumenDto[];
}
