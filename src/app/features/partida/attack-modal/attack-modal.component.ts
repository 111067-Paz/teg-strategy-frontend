import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {PaisJugadorDto} from '../../../core/models/PaisJugadorDto';
import {PaisDto} from '../../../core/models/PaisDto';
import {PaisResumenDto} from '../../../core/models/PaisResumenDto';

export interface AttackData {
  paisOrigen: number;
  paisDestino: number;
  ejercitoAtaque: number;
  jugadorDefensor: number;
}

@Component({
  selector: 'app-attack-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attack-modal.component.html',
  styleUrl: './attack-modal.component.css'
})
export class AttackModalComponent {
  @Input() visible = false;
  @Input() paisesList: PaisJugadorDto[] = [];
  @Input() paisesAdyacentesYEnemigos: PaisResumenDto[] = [];
  @Output() paisOrigenSeleccionado = new EventEmitter<number>();
  @Output() close = new EventEmitter<void>();
  @Output() attackConfirmed = new EventEmitter<AttackData>();

  // Datos del formulario
  selectedPaisOrigen: number | null = null;
  selectedPaisDestino: number | null = null;
  ejercitoAtaque = 1;
  selectedJugadorDefensor: number | null = null;

  onClosed() {
    this.close.emit();
    this.resetForm();
  }

  onConfirm() {
    if (this.isFormValid()) {
      const attackData: AttackData = {
        paisOrigen: this.selectedPaisOrigen!,
        paisDestino: this.selectedPaisDestino!,
        ejercitoAtaque: this.ejercitoAtaque,
        jugadorDefensor: this.selectedJugadorDefensor!
      };

      this.attackConfirmed.emit(attackData);
      this.resetForm();
    }
  }

  protected isFormValid(): boolean {
    return this.selectedPaisOrigen !== null &&
      this.selectedPaisDestino !== null &&
      this.ejercitoAtaque > 0 &&
      this.selectedJugadorDefensor !== null;
  }

  private resetForm() {
    this.selectedPaisOrigen = null;
    this.selectedPaisDestino = null;
    this.ejercitoAtaque = 1;
    this.selectedJugadorDefensor = null;
  }

  // Prevenir que el click en el contenido cierre el modal
  onContentClick(event: Event) {
    event.stopPropagation();
  }
}
