import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ColorDto} from '../models/Color';

@Injectable({
  providedIn: "root"
})
export class ColorService {
  private readonly API = 'https://retired-requesting-maldives-truly.trycloudflare.com/color';
  private http = inject(HttpClient);

  buscarPorId(id: number): Observable<ColorDto>{
    return this.http.get<ColorDto>(`${this.API}/${id}`);
  }
  obtenerColores(): Observable<ColorDto[]>{
    return this.http.get<ColorDto[]>(`${this.API}/`);
  }
}
