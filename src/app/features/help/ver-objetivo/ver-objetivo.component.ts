import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {TarjetaObjetivoDto} from '../../../core/models/JugadorDto';
import {JugadorService} from '../../../core/services/jugador.service';

@Component({
  selector: 'app-ver-objetivo',
  imports: [],
  templateUrl: './ver-objetivo.component.html',
  styleUrl: './ver-objetivo.component.css'
})
export class VerObjetivoComponent {

  @Input() visible = false;
  @Input() objetivo = '';
  @Input() jugadorId!: number;
  @Output() closeModal = new EventEmitter<void>();

  constructor(private jugadorService: JugadorService) {}

  // ngOnInit(): void {
  //   this.jugadorService.getObjetivoSecreto(this.jugadorId)
  //     .subscribe({
  //       next:(dto: TarjetaObjetivoDto) => {
  //         this.objetivo = dto.descripcion;
  //       },
  //       error: err => {
  //         console.error('Error al cargar objetivo', err);
  //         alert('No se pudo obtener el objetivo.');
  //       }
  //     });
  // }

  onClose() {
    this.closeModal.emit();
  }
}
