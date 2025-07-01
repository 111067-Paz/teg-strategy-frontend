import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {UsuarioResponseDto, UsuarioRequestDto, LoginDto, UsuarioRegistrarDto} from '../models/Usuario';
import {Observable} from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UsuarioService {

  private readonly API = 'https://retired-requesting-maldives-truly.trycloudflare.com/usuarios';

  private http = inject(HttpClient);

  listarUsuarios(): Observable<UsuarioResponseDto[]> {
    return this.http.get<UsuarioResponseDto[]>(this.API+"/listados");
  }

  obtenerUsuarioPorId(id: number): Observable<UsuarioResponseDto> {
    return this.http.get<UsuarioResponseDto>(`${this.API}/buscar/${id}`);
  }

  crearUsuario(dto: UsuarioRegistrarDto): Observable<UsuarioResponseDto> {
    return this.http.post<UsuarioResponseDto>(this.API +"/registrar", dto);
  }

  actualizarUsuario(id: number, dto: UsuarioRequestDto): Observable<UsuarioResponseDto> {
    return this.http.put<UsuarioResponseDto>(`${this.API}/actualizar/${id}`, dto);
  }

  eliminarUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/eliminar/${id}`);
  }

  login(creds: LoginDto): Observable<UsuarioResponseDto> {

    return this.http.post<UsuarioResponseDto>( `${this.API}/login`, creds);
  }

  logout(id: number): Observable<void> {
    return this.http.post<void>(`${this.API}/logout/${id}`, null);
  }

}
