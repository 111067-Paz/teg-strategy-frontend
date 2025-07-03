import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {PaisJugadorDto} from '../../../core/models/PaisJugadorDto';
import {AttackData} from '../attack-modal/attack-modal.component';
import {PaisService} from '../../../core/services/pais.service';
import {AuthService} from '../../../core/services/auth.service';
import {NgIf} from '@angular/common';

export interface ReagruparData {
  paisOrigen: number;
  paisDestino: number;
  ejercitos: number;
}
@Component({
  selector: 'app-modo-reagrupar',
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './modo-reagrupar.component.html',
  styleUrl: './modo-reagrupar.component.css'
})

export class ModoReagruparComponent {

  @Input() visible = false;
  @Input() paisesList: PaisJugadorDto[] = [];
  @Output() close = new EventEmitter<void>();
  @Output() confirmacion = new EventEmitter<ReagruparData>();

  selectedPaisOrigen: number | null = null;
  selectedPaisDestino: number | null = null;
  ejercitos = 0;

  errorMessage: string | null = null;

  paisService = inject(PaisService);
  authService = inject(AuthService);

  idPartida: number | null = 0;
  idJugador: number | null = 0;
  paisesDestino: PaisJugadorDto[] = [];

  constructor() {
    this.idPartida = this.authService.getCurrentPartida()!.id;
    this.idJugador = this.authService.getJugadorId();
  }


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
  onPaisOrigenChange() {
    this.errorMessage = null;
    if (this.selectedPaisOrigen !== null) {
      this.paisService.buscarLimitrofesPropios(this.selectedPaisOrigen, this.idJugador!, this.idPartida!).subscribe({
        next: (res) => {
          this.paisesDestino = res;
          this.selectedPaisDestino = null;
          if (this.paisesDestino.length === 0) {
            this.errorMessage = "Este país no limita con paises propios";
          }
        },
        error: () => {
          this.paisesDestino = [];
          this.selectedPaisDestino = null;
        }
      });
    }
  }

  onContentClick(event: Event) {
    event.stopPropagation();
  }
}

