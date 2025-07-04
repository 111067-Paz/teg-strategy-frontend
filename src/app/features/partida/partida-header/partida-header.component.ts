import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Router} from '@angular/router';
import {EstadoDto, EstadoPartida} from '../../../core/models/Estado';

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
  colorMap: { [key: string]: string } = {
    rojo: '#d32f2f',
    rosa: '#e573b4',
    verde: '#43a047',
    amarillo: '#ffd600',
    negro: '#1a1a1a',
    celeste: '#00bcd4',
  };



  constructor(private router: Router) {}

  /** Navegar a la pantalla de reglas */
  viewRules(): void {
    this.router.navigate(['/reglas']);
  }

  getColor(): string {
    return this.colorMap[this.playerColor] || this.playerColor || 'negro';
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
