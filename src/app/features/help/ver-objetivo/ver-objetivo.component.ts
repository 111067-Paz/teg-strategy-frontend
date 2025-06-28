import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {PartidaService} from '../../../core/services/partida.service';
import {JugadorService} from '../../../core/services/jugador.service';

@Component({
  selector: 'app-ver-objetivo',
  imports: [],
  templateUrl: './ver-objetivo.component.html',
  styleUrl: './ver-objetivo.component.css'
})
export class VerObjetivoComponent implements OnInit{

  @Input() visible = false;
  @Input() jugadorId!: number;
  @Output() closeModal = new EventEmitter<void>();

  objetivo = '';

  constructor(private jugadorService: JugadorService) {}

  ngOnInit(): void {
    this.jugadorService.getObjetivoSecreto(this.jugadorId).subscribe({
      next: dto => {
        this.objetivo = dto.descripcion;
      },
      error: () => {
        alert("Ha ocurrido un error.")
      }
    })
  }

  onClose() {
    this.closeModal.emit();
  }
}
