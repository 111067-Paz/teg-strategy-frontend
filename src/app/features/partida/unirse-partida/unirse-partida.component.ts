import {Component, inject} from '@angular/core';
import {NgForm, FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {PartidaService} from '../../../core/services/partida.service';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../../core/services/auth.service';
import {PartidaDto} from '../../../core/models/Partida';

@Component({
  selector: 'app-unirse-partida',
  imports: [
    FormsModule, CommonModule
  ],
  templateUrl: './unirse-partida.component.html',
  styleUrl: './unirse-partida.component.css'
})
export class UnirsePartidaComponent {
  token: string = '';
  errorMsg = '';
  private partidaService = inject(PartidaService);
  private authService = inject(AuthService);
  private router = inject(Router);
  volver() {
    this.router.navigate(['/menu_principal'])
  }
  unirse(form: NgForm) {
    if (form.invalid) {
      alert("Ingrese el token de la partida para continuar.");
      return;
    }

    const userId = this.authService.getUserId();
    if (!userId) {
      this.errorMsg = 'No estás logueado.';
      return;
    }

    this.partidaService.unirseAPartida(this.token.trim(), userId).subscribe({
      next: (partida: PartidaDto) => {
        this.authService.setCurrentPartida(partida);
        this.authService.setJugadorId(partida.jugadores.at(partida.jugadores.length -1)!.idJugador)
        this.router.navigate(['/lobby']);
      },
      error: () => {
        alert("La partida no se encuentra ")
      }
    });
  }
}
