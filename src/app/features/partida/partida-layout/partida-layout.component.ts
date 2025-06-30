import {Component, OnDestroy, OnInit} from '@angular/core';
import {PartidaSidebarComponent} from '../partida-sidebar/partida-sidebar.component';
import {MapaComponent} from '../../mapa/mapa/mapa.component';
import {PartidaHeaderComponent} from '../partida-header/partida-header.component';
import {interval, Subscription, switchMap} from 'rxjs';
import {PartidaService} from '../../../core/services/partida.service';
import {Router} from '@angular/router';
import {VerObjetivoComponent} from '../../help/ver-objetivo/ver-objetivo.component';
import {JugadorService} from '../../../core/services/jugador.service';
import {TarjetaObjetivoDto} from '../../../core/models/TarjetaObjetivoDto';
import {PaisJugadorDto} from '../../../core/models/PaisJugadorDto';
import {PartidaDto} from '../../../core/models/Partida';

type Phase = 'OBJETIVO' | 'PAISES' | 'ACCIONES';

@Component({
  selector: 'app-partida-layout',
  imports: [
    PartidaSidebarComponent,
    MapaComponent,
    PartidaHeaderComponent,
    VerObjetivoComponent
  ],
  templateUrl: './partida-layout.component.html',
  styleUrl: './partida-layout.component.css'
})
export class PartidaLayoutComponent implements OnInit, OnDestroy {

  // --- estado UI ---
  phase: Phase = 'PAISES';
  paisesList: PaisJugadorDto[] = [];


  // Para el modal de objetivo
  showObjetivo = false;
  objetivoTexto = '';

  // Datos de quién juega
  //todo taer id y nombre del jugador actual y el id de la partida
  currentPlayerId = 1;
  currentPlayer = 'Pepe';
  partidaId = 1;

  // Subscripciones
  private subscription: Subscription = new Subscription();
  private timerSub!: Subscription;

  constructor(
    private partidaService: PartidaService,
    private jugadorService: JugadorService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // cargar el texto del objetivo y disparar el modal
    this.openObjetivo();
    //refrescar inmediatamente y luego cada 2seg
    this.timerSub = interval(2000)
      .pipe(
        switchMap(() =>
          this.partidaService.getPartida(this.currentPlayerId))
      )
      .subscribe({
        next: (partida: PartidaDto) => {
          // asignar la fase según la descripción que viene del back
          this.phase = this.mapEstadoToPhase(partida.estado);
          // si entramos en PAISES, pedimos la lista de países
          if (this.phase === 'PAISES') {
            const me = partida.jugadores
              .find(j => j.idJugador === this.currentPlayerId);
            this.paisesList = me?.paises ?? [];
          }
        },
        error: (err) => {
          alert('No se pudo obtener el objetivo.');
        }
      });
  }

  private mapEstadoToPhase(estado: string): Phase {
    switch (estado) {
      case 'CREADA':
      case 'INICIADA':
        return 'OBJETIVO';
      case 'PRIMERA_RONDA':
      case 'SEGUNDA_RONDA':
      case 'INICIO_HOSTILIDADES':
        return 'PAISES';
      case 'EN_CURSO':
      case 'PAUSADA':
        return 'ACCIONES';
      default:
        return 'ACCIONES';
    }
  }

  onAbandonarPartida(): void {
    this.jugadorService.abandonarPartida(this.currentPlayerId, this.partidaId)
      .subscribe({
        next: () => {
          this.router.navigate(['/MenuPrincipal']);
        },
        error: err => {
          alert('Error al abandonar la partida');
        }
      });
  }

  openObjetivo() {
    this.jugadorService.getObjetivoSecreto(this.currentPlayerId)
      .subscribe({
        next: (dto: TarjetaObjetivoDto) => {
          this.objetivoTexto = dto.descripcion;
          this.showObjetivo = true;
        },
        error: err => {
          alert('No se pudo obtener el objetivo.');
        }
      });
  }

  onSecretClose(): void {
    this.showObjetivo = false;
  }

  onTerritoryOk(): void {
    this.phase = 'ACCIONES';
  }

  onFinishTurn() {
    // todo aquí va la lógica para terminar el turno
  }

  handleCountryClick($event: PaisJugadorDto) {
    // todo aquí va la lógica para "incorporar ejército" en ese país...
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.timerSub.unsubscribe();
  }
}
