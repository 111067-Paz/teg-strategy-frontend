import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {UsuarioResponseDto, UsuarioRequestDto, LoginDto} from '../models/class/Usuario';
import {Observable} from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UsuarioService {

  private readonly API = 'http://localhost:8080/api/usuarios';

  private http = inject(HttpClient);

  listarUsuarios(): Observable<UsuarioResponseDto[]> {
    return this.http.get<UsuarioResponseDto[]>(this.API);
  }

  obtenerUsuarioPorId(id: number): Observable<UsuarioResponseDto> {
    return this.http.get<UsuarioResponseDto>(`${this.API}/${id}`);
  }

  crearUsuario(dto: UsuarioRequestDto): Observable<UsuarioResponseDto> {
    return this.http.post<UsuarioResponseDto>(this.API, dto);
  }

  actualizarUsuario(id: number, dto: UsuarioRequestDto): Observable<UsuarioResponseDto> {
    return this.http.put<UsuarioResponseDto>(`${this.API}/${id}`, dto);
  }

  eliminarUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }

  login(creds: LoginDto): Observable<UsuarioResponseDto> {
    const params = new HttpParams()
      .set('login', creds.login)
      .set('contrasenia', creds.contrasenia);

    return this.http.post<UsuarioResponseDto>(
      `${this.API}/login`,
      null,
      {params}
    );
  }

  logout(id: number): Observable<void> {
    return this.http.post<void>(`${this.API}/logout/${id}`, null);
  }

}
