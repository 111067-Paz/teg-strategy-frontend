import {Component, inject, OnInit, OnDestroy} from '@angular/core';

import {PartidaService} from '../../../core/services/partida.service';
import {Router} from '@angular/router';
import {AuthService} from '../../../core/services/auth.service';
import {PartidaDto} from '../../../core/models/Partida';
import {switchMap} from 'rxjs';
import {JugadorService} from '../../../core/services/jugador.service';
import Swal from 'sweetalert2';

interface PlayerDto {
  id: number;
  nombre: string;
  avatarUrl: string;
}

@Component({
  selector: 'app-lobby',
  templateUrl: './lobby.component.html',
  styleUrl: './lobby.component.css'
})
export class LobbyComponent implements OnInit, OnDestroy {
  partida: PartidaDto | null = null;
  players: PlayerDto[] = [];
  token: string = '';
  copyMsg = '';
  userId: number | null = null;
  private intervalId: any;

  private authService = inject(AuthService);
  private partidaService = inject(PartidaService);
  private jugadorService = inject(JugadorService);
  private router = inject(Router);

  ngOnInit() {
    this.userId = this.authService.getUserId();
    this.loadPartida();

    // intrvalo para acutalizar los jugadores del lobby cada 2 segundos
    this.intervalId = setInterval(() => {
      this.loadPartida();
    }, 2000);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  loadPartida() {
    this.partida = this.authService.getCurrentPartida();
    if (!this.partida) {
      //alert("No hay partida en curso");
      Swal.fire({
        title: 'No hay partida en curso',
        //text: err,
        icon: 'warning',
        confirmButtonText: 'Aceptar',
        customClass: {
          popup: 'custom-modal-swal',
          title: 'custom-modal-title-swal',
          confirmButton: 'custom-modal-btn-swal'
        }
      });
      this.router.navigate(['/menu_principal']);
      return;
    }

    console.log(this.partida);
    this.partidaService.obtenerPartidaPorId(this.partida.id).subscribe({
      next: (data: PartidaDto) => {
        this.partida = data;
        this.token = data.token;
        this.authService.setCurrentPartida(data);

        console.log(data);
        if(data.estado==='PRIMERA_RONDA'){
          console.log(data);
          this.authService.setCurrentPartida(data);
          this.router.navigate(['/partida_layout']);
          if(this.intervalId) clearInterval((this.intervalId));
        }

        if (data.jugadores && Array.isArray(data.jugadores)) {
          this.players = data.jugadores.map(j => ({
            id: j.id,
            nombre: j.nombre,
            avatarUrl: j.esBot ? '/assets/images/soldado.png' : '/assets/images/soldado2.png'
          }));
        }
      },
      error: () => {
        //alert("No se pudo obtener la partida");
        Swal.fire({
          title: 'No se pudo obtener la partida',
          //text: err,
          icon: 'warning',
          confirmButtonText: 'Aceptar',
          customClass: {
            popup: 'custom-modal-swal',
            title: 'custom-modal-title-swal',
            confirmButton: 'custom-modal-btn-swal'
          }
        });
        this.router.navigate(['/menu_principal']);
      }
    });
  }

  copyToken() {
    if (!this.token) return;
    navigator.clipboard.writeText(this.token)
      .then(() => {
        this.copyMsg = 'Token copiado';
        setTimeout(() => this.copyMsg = '', 2000);
      })
      .catch(() => alert("Error al copiar token"));
  }

  isUserCreator(): boolean {
    if (!this.partida) return false;
    return this.userId === this.partida.usuarioCreador?.id;
  }

  iniciarPartida() {
    if (!this.partida) return;
    this.partidaService.iniciarPartida(this.partida.id).subscribe({
      next: (partida: PartidaDto) => {
        this.partida = partida;
        this.authService.setCurrentPartida(partida);
        speechSynthesis.speak(
          new SpeechSynthesisUtterance("¡Iniciando partida… espera un momento!")
        );

        //si el primer turno es del bot juega e inicia la partida lista para el jugador Humano
        if (partida.turnoActual && partida.turnoActual.esBot) {
          this.partidaService.jugarTurno(partida.id).pipe(

            switchMap(() =>   this.jugadorService.finalizarTurno(partida.turnoActual.id)),
            switchMap(() => this.partidaService.obtenerPartidaPorId(partida.id))
          ).subscribe({
            next: (partidaActualizada: PartidaDto) => {
              this.partida = partidaActualizada;
              this.authService.setCurrentPartida(partidaActualizada);
              this.router.navigate(['/partida_layout']);
            },
            error: (err) => {
              //alert('Error al ejecutar turno del bot: ' + err);
              Swal.fire({
                title: 'Error al ejecutar turno del bot',
                //text: err,
                icon: 'warning',
                confirmButtonText: 'Aceptar',
                customClass: {
                  popup: 'custom-modal-swal',
                  title: 'custom-modal-title-swal',
                  confirmButton: 'custom-modal-btn-swal'
                }
              });
              this.router.navigate(['/partida_layout']);
            }
          });
        } else {
          this.router.navigate(['/partida_layout']);
        }
      },
      error: (err) => {
        //alert('No se pudo iniciar la partida: '+err);
        Swal.fire({
          title: 'No se pudo iniciar la partida',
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
