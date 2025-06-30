import {Component, EventEmitter, Input, Output} from '@angular/core';
import {TarjetaPaisDto} from '../../../core/models/TarjetaPaisDto';

@Component({
  selector: 'app-ver-tarjeta-pais',
  imports: [],
  templateUrl: './ver-tarjeta-pais.component.html',
  styleUrl: './ver-tarjeta-pais.component.css'
})
export class VerTarjetaPaisComponent {

  /** Controla si el modal está visible */
  @Input() visible = false;
  /** Datos de la tarjeta recibida */
  @Input() tarjeta!: TarjetaPaisDto;
  /** Evento que cierra el modal */
  @Output() closeModal = new EventEmitter<void>();

  onClose() {
    this.closeModal.emit();
  }
}
