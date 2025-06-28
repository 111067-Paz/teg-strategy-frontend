import {Component, EventEmitter, Output} from '@angular/core';

@Component({
  selector: 'app-partida-sidebar',
  imports: [],
  templateUrl: './partida-sidebar.component.html',
  styleUrl: './partida-sidebar.component.css'
})
export class PartidaSidebarComponent {

  /** Evento que dispara cuando el jugador quiere tomar su tarjeta */
  @Output() tomarObjetivo = new EventEmitter<void>();

  onTomarObjetivo(): void {
    this.tomarObjetivo.emit();
  }
}
