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
  estado: EstadoDto;
  usuarioCreador: UsuarioResponseDto;
  fechaCreada: number[];
  jugadores: JugadorResumenDto[];
}
