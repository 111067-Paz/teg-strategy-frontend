import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Partida } from '../../../core/models/class/Partida';

@Component({
  selector: 'app-estado-partida',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './estado-partida.component.html',
  styleUrls: ['./estado-partida.component.css']
})
export class EstadoPartidaComponent {
  @Input() partida! : Partida;
}
