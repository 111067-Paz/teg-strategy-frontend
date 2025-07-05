import {Component, inject} from '@angular/core';
import {NgForm, FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {PartidaService} from '../../../core/services/partida.service';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../../core/services/auth.service';
import {PartidaDto} from '../../../core/models/Partida';
import Swal from 'sweetalert2';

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
     //  alert("Ingrese el token de la partida para continuar.");
       return;
    }

    const userId = this.authService.getUserId();
    if (!userId) {
      //this.errorMsg = 'No estás logueado.';
      Swal.fire({
        title: 'No estás logueado',
        //text: err,
        icon: 'warning',
        confirmButtonText: 'Aceptar',
        customClass: {
          popup: 'custom-modal-swal',
          title: 'custom-modal-title-swal',
          confirmButton: 'custom-modal-btn-swal'
        }
      });
      this.router.navigate(['/login']);
      return;
    }

    this.partidaService.unirseAPartida(this.token.trim(), userId).subscribe({
      next: (partida: PartidaDto) => {
        this.authService.setCurrentPartida(partida);
        this.authService.setJugadorId(partida.jugadores.at(partida.jugadores.length -1)!.id)
        this.router.navigate(['/lobby']);
      },
      // error: () => {
      //   alert("La partida no se encuentra ")
      // }
      error: err => {
        Swal.fire({
          title: 'No se encuentra la partida, verifica el Token',
          //text: err,
          icon: 'warning',
          confirmButtonText: 'Aceptar',
          customClass: {
            popup: 'custom-modal-swal',
            title: 'custom-modal-title-swal',
            confirmButton: 'custom-modal-btn-swal'
          }
        });
      }
    });
  }
}
