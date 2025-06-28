import { Component, inject } from '@angular/core';
import {PartidaService} from '../../../core/services/partida.service';
import {Router, RouterLink} from '@angular/router';
import {FormsModule, NgForm} from '@angular/forms';
import {CommonModule} from '@angular/common';


@Component({
  selector: 'app-crear-partida',
  imports: [
    FormsModule, CommonModule, RouterLink
  ],
  templateUrl: './crear-partida.component.html',
  styleUrl: './crear-partida.component.css'
})
export class CrearPartidaComponent {

  nombre       = '';
  modo: 'BOT' | 'MULTI' = 'BOT';
  dificultad   = 'Novato';
  botCount     = 1;
  errorMsg     = '';

  private partidaService = inject(PartidaService);
  private router: Router = inject(Router);


  volver() {

  }

  crearPartida(form: NgForm) {

  }
}
