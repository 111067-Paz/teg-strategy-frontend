import {Component, OnDestroy, OnInit} from '@angular/core';
import {SidebarComponent} from '../partida-sidebar/sidebar.component';
import {MapaComponent} from '../../mapa/mapa/mapa.component';
import {PartidaHeaderComponent} from '../partida-header/partida-header.component';
import {Subscription} from 'rxjs';
import {PartidaService} from '../../../core/services/partida.service';
import {Router} from '@angular/router';
import {VerObjetivoComponent} from '../../help/ver-objetivo/ver-objetivo.component';
import {JugadorService} from '../../../core/services/jugador.service';
import {TarjetaObjetivoDto} from '../../../core/models/class/Jugador';

@Component({
  selector: 'app-partida-layout',
  imports: [
    SidebarComponent,
    MapaComponent,
    PartidaHeaderComponent,
    VerObjetivoComponent
  ],
  templateUrl: './partida-layout.component.html',
  styleUrl: './partida-layout.component.css'
})
export class PartidaLayoutComponent implements OnInit, OnDestroy {

  constructor(
    private partidaService: PartidaService,
    private jugadorService: JugadorService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // todo Supongamos que PartidaService expone un BehaviorSubject<string> con el turno actual
    this.subscription = this.partidaService.currentPlayer$.subscribe({
      next: name => {
        this.currentPlayer = name;
      },
      error: () => {
        alert("Ha ocurrido un error.")
      }
    })
  }

  currentPlayer: string = 'Jugador';
  currentPlayerId = 1;
  private subscription: Subscription = new Subscription();
  showObjetivo = false;
  objetivoTexto = '';

  handleAbandonar(): void {
    // Lógica para abandonar la partida
    this.partidaService.abandonarPartida();
    // Redirigir al menú principal
    this.router.navigate(['/menu_principal']);
  }

  openObjetivo() {
    this.jugadorService.getObjetivoSecreto(this.currentPlayerId)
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

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
