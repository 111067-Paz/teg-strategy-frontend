import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-partida-header',
  imports: [],
  templateUrl: './partida-header.component.html',
  styleUrl: './partida-header.component.css'
})
export class PartidaHeaderComponent {

  /** Nombre del jugador en turno, lo inyecta el padre */
  @Input() playerName: string = 'Jugador';
  /** Evento que dispara cuando se hace click en “Abandonar Partida” */
  @Output() abandonarPartida = new EventEmitter<void>();

  @Output() objectiveRequested = new EventEmitter<void>();

  constructor(private router: Router) {}

  /** Navegar a la pantalla de reglas */
  viewRules(): void {
    this.router.navigate(['/reglas']);
  }

  onRequestObjective() {
    this.objectiveRequested.emit();
  }

  /** Navegar al historial de movimientos */
  viewObjective(): void {
    this.router.navigate(['/ver-objetivo']);
  }

  /** Emite el evento al padre */
  onAbandonar(): void {
    this.abandonarPartida.emit();
  }
}
