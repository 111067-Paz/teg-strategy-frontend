import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {PaisJugadorDto} from '../../../core/models/PaisJugadorDto';
import {AttackData} from '../attack-modal/attack-modal.component';

export interface ReagruparData {
  paisOrigen: number;
  paisDestino: number;
  ejercitos: number;
}
@Component({
  selector: 'app-modo-reagrupar',
  imports: [
    FormsModule
  ],
  templateUrl: './modo-reagrupar.component.html',
  styleUrl: './modo-reagrupar.component.css'
})

export class ModoReagruparComponent {

  @Input() visible = false;
  @Input() paisesList: PaisJugadorDto[] = [];
  @Output() close = new EventEmitter<void>();
  @Output() confirmacion = new EventEmitter<ReagruparData>();

  // Datos del formulario
  selectedPaisOrigen: number | null = null;
  selectedPaisDestino: number | null = null;
  ejercitos = 0;

  onClosed() {
    this.close.emit();
    this.resetForm();
  }

  onConfirm() {
    if (this.isFormValid()) {
      const reagruparData: ReagruparData = {
        paisOrigen: this.selectedPaisOrigen!,
        paisDestino: this.selectedPaisDestino!,
        ejercitos: this.ejercitos,
      };

      this.confirmacion.emit(reagruparData);
      this.resetForm();
    }
  }

  protected isFormValid(): boolean {
    return this.selectedPaisOrigen !== null &&
      this.selectedPaisDestino !== null &&
      this.ejercitos > 0
  }

  private resetForm() {
    this.selectedPaisOrigen = null;
    this.selectedPaisDestino = null;
    this.ejercitos = 1;
  }

  // Prevenir que el click en el contenido cierre el modal
  onContentClick(event: Event) {
    event.stopPropagation();
  }
}

