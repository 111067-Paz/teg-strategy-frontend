import {Component, OnInit, inject} from '@angular/core';
import {PartidaService} from '../../../core/services/partida.service';
import {Router} from '@angular/router';
import {FormsModule, NgForm} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {CrearPartidaDto} from '../../../core/models/PartidaDtos';
import {AuthService} from '../../../core/services/auth.service';
import {PartidaDto} from '../../../core/models/Partida';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-partida',
  imports: [
    FormsModule, CommonModule
  ],
  templateUrl: './crear-partida.component.html',
  styleUrl: './crear-partida.component.css'
})
export class CrearPartidaComponent implements OnInit {

  crearPartidaDto: CrearPartidaDto = {
    nombre: '',
    contraBots: false,
    dificultadBot: '',
    cantidadBots: 0,
    idUsuarioCreador: 0
  };

  private partidaService = inject(PartidaService);
  private router: Router = inject(Router);
  private authService = inject(AuthService);

  ngOnInit(): void {
    const userId = this.authService.getUserId();
    if (!userId) {
      //alert('No estás logueado');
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
    this.crearPartidaDto.idUsuarioCreador = userId;
    this.crearPartidaDto.dificultadBot = 'Novato'
  }

  volver() {
    this.router.navigate(['/menu_principal'])
  }

  crearPartidas(form: NgForm) {
    if (form.invalid) {
      //alert("Complete los campos para continuar.");
      Swal.fire({
        title: 'Complete los campos para continuar',
        //text: err,
        icon: 'warning',
        confirmButtonText: 'Aceptar',
        customClass: {
          popup: 'custom-modal-swal',
          title: 'custom-modal-title-swal',
          confirmButton: 'custom-modal-btn-swal'
        }
      });
      return;
    }
    this.crearPartidaBots();
  }

  goLobby() {
    speechSynthesis.speak(
      new SpeechSynthesisUtterance("¡Partida creada con éxito! ¡A jugar…")
    );
    this.router.navigate(['/lobby']);
  }

  crearPartidaBots(): void {
    console.log(this.crearPartidaDto);
    this.partidaService.crearPartida(this.crearPartidaDto).subscribe({
      next: (partida: PartidaDto) => {
        this.authService.setCurrentPartida(partida);
        this.authService.setToken(partida.token);
        this.authService.setJugadorId(partida.jugadores.at(0)!.id)
        this.goLobby();
      },
      error: err => {
        // console.error("error creando partida", err)
        // alert("No se puede crear la partida")
        Swal.fire({
          title: 'No se puede crear la partida',
          //text: err,
          icon: 'warning',
          confirmButtonText: 'Aceptar',
          customClass: {
            popup: 'custom-modal-swal',
            title: 'custom-modal-title-swal',
            confirmButton: 'custom-modal-btn-swal'
          }
        });
        return;
      }
    });
  }

}
