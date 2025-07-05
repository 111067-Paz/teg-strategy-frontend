import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {Router} from '@angular/router';
import {EstadoDto, EstadoPartida} from '../../../core/models/Estado';
import {PartidaDto} from '../../../core/models/Partida';
import {AuthService} from '../../../core/services/auth.service';

@Component({
  selector: 'app-partida-header',
  imports: [],
  templateUrl: './partida-header.component.html',
  styleUrl: './partida-header.component.css'
})
export class PartidaHeaderComponent {

  /** Nombre del jugador en turno, lo inyecta el padre */
  @Input() playerName: string = 'Jugador';
  @Input() estadoPartida: string = "";
  /** Evento que dispara cuando se hace click en “Abandonar Partida” */
  @Input() phase!: 'OBJETIVO'|'PAISES'| 'EJERCITOS' |'ACCIONES';
  @Input() paused = false;
  @Output() abandonarPartida = new EventEmitter<void>();
  @Output() objectiveRequested = new EventEmitter<void>();
  @Output() misPaises          = new EventEmitter<void>();
  @Output() togglePause       = new EventEmitter<void>();
  @Input() myPlayerName!: string;
  @Input() playerColor: string = 'negro';
  @Input() playerTurnoColor!: string;
  colorMap: { [key: string]: string } = {
    rojo: '#F3090FFF',
    rosa: '#d51c88',
    verde: '#1da322',
    amarillo: '#c1a719',
    negro: '#000000',
    celeste: '#23a2b5',
  };



  partida: PartidaDto | null = null;
  authService = inject(AuthService);


  constructor(private router: Router) {
    this.partida = this.authService.getCurrentPartida();
  }

  /** Navegar a la pantalla de reglas */
  viewRules(): void {
    this.router.navigate(['/reglas']);
  }

  getColor(): string {
    return this.colorMap[this.playerColor] || this.playerColor || 'negro';
  }
  getColorTurno(): string {
    return this.colorMap[this.playerTurnoColor] || this.playerColor || 'negro';
  }

  onRequestObjective() {
    this.objectiveRequested.emit();
  }

  /** Navegar a mostar el objetivo */
  viewObjective(): void {
    this.router.navigate(['/ver-objetivo']);
  }

  /** Emite el evento al padre */
  onAbandonar(): void {
    this.abandonarPartida.emit();
  }

  onMisPaisesClick() {
    this.misPaises.emit();
  }

  onTogglePauseClick() {
    this.togglePause.emit(); }
}
