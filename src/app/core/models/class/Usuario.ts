import {Partida, PartidaDto} from './Partida';

export interface UsuarioRequestDto {
  nickName: string;
  email: string;
  contrasenia: string;
}

export interface UsuarioResponseDto {
  id: number;
  nickName: string;
  token: string;
  email: string;
  partidas?: PartidaDto[];
}

export interface LoginDto {
  login: string;
  contrasenia: string;
}
export interface UsuarioRegistrarDto {
  nickName: string;
  contrasenia: string;
  email: string;
}
