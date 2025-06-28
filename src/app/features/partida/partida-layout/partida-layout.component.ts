import {Component, OnDestroy, OnInit} from '@angular/core';
import {SidebarComponent} from '../partida-sidebar/sidebar.component';
import {MapaComponent} from '../../mapa/mapa/mapa.component';
import {PartidaHeaderComponent} from '../partida-header/partida-header.component';
import {Subscription} from 'rxjs';
import {PartidaService} from '../../../core/services/partida.service';
import {Router} from '@angular/router';
import {VerObjetivoComponent} from '../../help/ver-objetivo/ver-objetivo.component';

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
    private router: Router
  ) {}

  ngOnInit(): void {
    throw new Error('Method not implemented.');
    // todo Supongamos que PartidaService expone un BehaviorSubject<string> con el turno actual
    //this.subscription = this.partidaService.currentPlayer$
    //       .subscribe(name => this.currentPlayer = name);
  }

  currentPlayer: string = 'Jugador';
  private subscription: Subscription = new Subscription();
  showObjetivo = false;

  handleAbandonar(): void {
    // Lógica para abandonar la partida
    this.partidaService.abandonarPartida();
    // Redirigir al menú principal
    this.router.navigate(['/menuPrincipal']);
  }

  openObjetivo() {
    this.showObjetivo = true;
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
