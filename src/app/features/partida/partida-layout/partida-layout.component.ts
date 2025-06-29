import {Component, OnDestroy, OnInit} from '@angular/core';
import {PartidaSidebarComponent} from '../partida-sidebar/partida-sidebar.component';
import {MapaComponent} from '../../mapa/mapa/mapa.component';
import {PartidaHeaderComponent} from '../partida-header/partida-header.component';
import {interval, Subscription, switchMap} from 'rxjs';
import {PartidaService} from '../../../core/services/partida.service';
import {Router} from '@angular/router';
import {VerObjetivoComponent} from '../../help/ver-objetivo/ver-objetivo.component';
import {JugadorService} from '../../../core/services/jugador.service';
import {TarjetaObjetivoDto} from '../../../core/models/JugadorDto';
import {EstadoDto} from '../../../core/models/Estado';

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

  phase: Phase = 'OBJETIVO';
  paisesList: string[] = [];
  private timerSub!: Subscription;

  constructor(
    private partidaService: PartidaService,
    private jugadorService: JugadorService,
    private router: Router
  ) {}

  private mapEstadoToPhase(estado: string): Phase {
    switch (estado) {
      case 'creada':
      case 'iniciada':
        return 'OBJETIVO';
      case 'primeraRonda':
      case 'segundaRonda':
      case 'inicioHostilidades':
        return 'PAISES';
      case 'enCurso':
      case 'pausada':
        return 'ACCIONES';
      default:
        return 'ACCIONES';
    }
  }

  ngOnInit(): void {
    // refrescar inmediatamente y luego cada 2seg
    this.timerSub = interval(2000)
      .pipe(
        switchMap(() => this.partidaService.getEstadoPartida(this.currentPlayerId))
      )
      .subscribe((state: EstadoDto) => {
        this.mapEstadoToPhase(state.descripcion);
        //todo this.paisesList =
      });
  }

  currentPlayerId = 1;
  currentPlayer = 'Pepe';
  jugadorId = 1;
  private subscription: Subscription = new Subscription();
  showObjetivo = false;
  objetivoTexto = '';

  onAbandonarPartida(): void {
    this.jugadorService.abandonarPartida(this.jugadorId)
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
    this.jugadorService.getObjetivoSecreto(this.jugadorId)
      .subscribe({
        next: (dto: TarjetaObjetivoDto) => {
          this.objetivoTexto = dto.descripcion;
          this.showObjetivo = true;
        },
        error: err => {
          console.error('Error al cargar objetivo', err);
          alert('No se pudo obtener el objetivo.');
        }
      });
  }

  onSecretClose(): void {
    this.phase = 'PAISES';
  }

  onTerritoryOk(): void {
    this.phase = 'ACCIONES';
  }

  onFinishTurn(): void {
    // TODO lógica de finalizar turno…
  }


  




  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.timerSub.unsubscribe();
  }
}
