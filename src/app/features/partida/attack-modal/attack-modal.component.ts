import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {PaisJugadorDto} from '../../../core/models/PaisJugadorDto';
import {PaisDto} from '../../../core/models/PaisDto';
import {PaisResumenDto} from '../../../core/models/PaisResumenDto';
import {PaisService} from '../../../core/services/pais.service';
import {JugadorPartidaDto} from '../../../core/models/JugadorDto';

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
  @Input() partida!: { jugadores: JugadorPartidaDto[] };
  @Input() jugadorActualId!: number;

  @Input() paisesAdyacentesYEnemigos: PaisResumenDto[] = [];
  @Output() paisOrigenSeleccionado = new EventEmitter<number>();
  @Output() close = new EventEmitter<void>();
  @Output() attackConfirmed = new EventEmitter<AttackData>();

  // Datos del formulario
  selectedPaisOrigen: number | null = null;
  selectedPaisDestino: number | null = null;
  ejercitoAtaque = 1;
  selectedJugadorDefensor: number | null = null;

  paisesDestino: PaisResumenDto[] = [];

  private paisService = inject(PaisService);
  onPaisOrigenChange() {
    if (this.selectedPaisOrigen !== null) {
      this.paisService.buscarLimitrofesById(this.selectedPaisOrigen).subscribe({
        next: (res) => {
          this.paisesDestino = res;
          this.selectedPaisDestino = null;
        },
        error: () => {
          this.paisesDestino = [];
          this.selectedPaisDestino = null;
        }
      });
    }

    this.paisOrigenSeleccionado.emit(this.selectedPaisOrigen ?? -1);
  }

  //todo: a modo de ejemplo cambiar y/o modificar cuando este el endpoint de los paises limitrofes con el id del jugador( agregar en el html) lafuncion OnPaisDestinoChange()

  // onPaisDestinoChange() {
  //   const defensores = this.getJugadoresDefensores();
  //   this.selectedJugadorDefensor = defensores.length === 1 ? defensores[0].id : null;
  // }
  //
  // getJugadoresDefensores(): JugadorPartidaDto[] {
  //   if (!this.partida || !this.selectedPaisDestino) return [];
  //   return this.partida.jugadores.filter(j =>
  //     j.id !== this.jugadorActualId &&
  //     j.paises.some((pais: PaisJugadorDto) => pais.id === this.selectedPaisDestino)
  //   );
  // }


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

  onContentClick(event: Event) {
    event.stopPropagation();
  }
}
