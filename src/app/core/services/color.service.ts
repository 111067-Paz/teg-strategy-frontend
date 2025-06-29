import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ColorDto} from '../models/partidaResponse.dto';

@Injectable({
  providedIn: "root"
})
export class ColorService {
  private readonly API = 'http://localhost:8080/color';
  private http = inject(HttpClient);

  buscarPorId(id: number): Observable<ColorDto>{
    return this.http.get<ColorDto>(`${this.API}/${id}`);
  }
  obtenerColores(): Observable<ColorDto[]>{
    return this.http.get<ColorDto[]>(`${this.API}/`);
  }
}
