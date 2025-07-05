import {Component, EventEmitter, inject, Input, OnInit, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {PaisJugadorDto} from '../../../core/models/PaisJugadorDto';
import {PaisDto} from '../../../core/models/PaisDto';
import {PaisResumenDto} from '../../../core/models/PaisResumenDto';
import {PaisService} from '../../../core/services/pais.service';
import {JugadorPartidaDto} from '../../../core/models/JugadorDto';
import {JugadorService} from '../../../core/services/jugador.service';
import {AuthService} from '../../../core/services/auth.service';
import {Event} from '@angular/router';

export interface AttackData {
  paisOrigen: number;
  paisDestino: number;
  ejercitoAtaque: number;
  jugadorDefensor: JugadorPartidaDto;
}

@Component({
  selector: 'app-attack-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attack-modal.component.html',
  styleUrl: './attack-modal.component.css'
})
export class AttackModalComponent implements OnInit {

  @Input() visible = false;
  @Input() paisesList: PaisJugadorDto[] = [];
  @Input() partida!: { jugadores: JugadorPartidaDto[] };
  @Input() jugadorActualId!: number;

  @Input() paisesAdyacentesYEnemigos: PaisResumenDto[] = [];
  @Output() paisOrigenSeleccionado = new EventEmitter<number>();
  @Output() close = new EventEmitter<void>();
  @Output() attackConfirmed = new EventEmitter<AttackData>();

  // Datos del formulario
  selectedPaisOrigen = 0;
  selectedPaisDestino = 0;
  ejercitoAtaque = 1;
  selectedJugadorDefensor: JugadorPartidaDto | null = null;
  jugadorDelPais: JugadorPartidaDto | null = null;

  paisesDestino: PaisJugadorDto[] = [];

  private paisService = inject(PaisService);
  private jugadorService = inject(JugadorService);

  idPartida: number = 0;
  idJugador: number = 0;
  authService = inject(AuthService);

  constructor() {
    this.idPartida = this.authService.getCurrentPartida()!.id;
    this.idJugador = this.authService.getJugadorId()!;
  }

  onPaisOrigenChange() {
    this.paisesDestino = [];
    this.selectedPaisDestino = 0;
    this.jugadorDelPais = null;
    if (this.selectedPaisOrigen! > 0 || this.idJugador !== null || this.idPartida !== null) {
      this.paisService.buscarLimitrofesAjenos(this.selectedPaisOrigen,this.idJugador,this.idPartida).subscribe({
        next: (res) => {
          /** HACER QUE TRAIGA TODOS LOS QUE NO SON DEL JUGADOR Y SON LIMITROFES **/
          this.paisesDestino = res;
          this.selectedPaisDestino = 0;
        },
        error: () => {
          this.paisesDestino = [];
          this.selectedPaisDestino = 0;
        }
      });
    }

    this.paisOrigenSeleccionado.emit(this.selectedPaisOrigen ?? -1);
  }

  onPaisDestinoChange(): void {
    if (this.selectedPaisDestino) {
      this.obtenerJugadorDelPais(this.selectedPaisDestino);
    } else {
      this.jugadorDelPais = null;
    }
    console.log('País de destino seleccionado:', this.selectedPaisDestino);
  }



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
    const paisOrigen = this.paisesList.find(p => p.id === this.selectedPaisOrigen);
    const ejercitosDisponibles = paisOrigen?.ejercitos ?? 0;
    return this.selectedPaisOrigen !== 0 &&
      this.selectedPaisDestino !== 0 &&
      this.ejercitoAtaque > 1 &&
      this.selectedJugadorDefensor !== null &&
      this.ejercitoAtaque >= 1 &&
      ejercitosDisponibles >= 2 &&
      this.ejercitoAtaque <= ejercitosDisponibles - 1

  }

  getMaxAtaque(): number {
    const paisOrigen = this.paisesList.find(p => p.id === this.selectedPaisOrigen);
    const ejercitos = paisOrigen?.ejercitos ?? 0;
    return Math.max(ejercitos - 1, 1);
  }

  private resetForm() {
    this.selectedPaisOrigen = 0;
    this.selectedPaisDestino = 0;
    this.ejercitoAtaque = 1;
    this.selectedJugadorDefensor = null;
    this.jugadorDelPais = null;
  }

  onContentClick(event: MouseEvent) {
    event.stopPropagation();
  }

  obtenerJugadorDelPais(id: number | string) {
    const paisEncontrado = this.paisesDestino.find(p => p.id.toString() === id);
    if (paisEncontrado && paisEncontrado.idJugador !== undefined) {
      const idJugador = paisEncontrado.idJugador;

      this.jugadorService.getById(idJugador).subscribe({
        next: response => {
          this.jugadorDelPais = response;
          this.selectedJugadorDefensor = response
          console.log('Jugador defensor cargado:', this.jugadorDelPais);
        },
        error: err => {
          console.error("Error al obtener el jugador defensor:", err);
          this.jugadorDelPais = null;
          this.selectedJugadorDefensor = null;
        }
      });
    } else {
      console.warn(`No se encontró el país con ID ${id} en los destinos o no tiene idJugador.`);
      this.jugadorDelPais = null;
    }
  }

  ngOnInit(): void {

  }
}
