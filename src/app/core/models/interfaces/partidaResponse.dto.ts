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

export interface UsuarioResponseDto {
  id: number;
  nickName: string;
  token: string;
  email: string;

  partidas: any[] | null;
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
