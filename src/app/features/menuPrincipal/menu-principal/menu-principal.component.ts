
import { Component, OnInit }      from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { CommonModule }           from '@angular/common';
import { DatePipe }               from '@angular/common';
import { PartidaService }         from '../../../core/services/partida.service';
import {of} from 'rxjs';
import {PartidaDto} from '../../../core/models/Partida';
import {AuthService} from '../../../core/services/auth.service';
import {PartidaResponseDto} from '../../../core/models/PartidaDtos';

@Component({
  selector: 'app-menu-principal',
  standalone: true,
  imports: [CommonModule, RouterLink],
  providers: [ DatePipe ],
  templateUrl: './menu-principal.component.html',
  styleUrls: ['./menu-principal.component.css']
})
export class MenuPrincipalComponent implements OnInit {
  partidas: PartidaResponseDto[] = [];

  constructor(
    private router: Router,
    private partidaService: PartidaService,
    private datePipe: DatePipe,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    const idUser =this.authService.getUserId();
    if(!idUser){
      console.log("No se pudo obtener el user",idUser);
      return;
    }
    this.partidaService. getAllPartidasForUser(idUser).subscribe({
      next: (datos) => {
        console.log('Partidas desde el servicio:', datos);
        this.partidas = datos;
      },
      error: (err) => {
        console.error('Error al cargar partidas', err);
        this.partidas = [];
      }
    });
  }


  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  /** Convierte [yyyy,MM,dd,HH,mm,ss,…] a “dd/MM/yyyy HH:mm” */
  formatFecha(fechaArr: number[]): string {
    const [y, m, d, h, mi] = fechaArr;
    const dt = new Date(y, m - 1, d, h, mi);
    return this.datePipe.transform(dt, 'dd/MM/yyyy HH:mm')!;
  }

  protected readonly of = of;
}
