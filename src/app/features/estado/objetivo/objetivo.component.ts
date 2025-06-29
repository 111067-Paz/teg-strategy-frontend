import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {TarjetaObjetivoDto} from '../../../core/models/TarjetaObjetivoDto';

@Component({
  selector: 'app-objetivo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './objetivo.component.html',
  styleUrls: ['./objetivo.component.css']
})
export class ObjetivoComponent {
  @Input() objetivo!: TarjetaObjetivoDto;
}

/*
Este componente:
1. Muestra el objetivo secreto del jugador
2. Incluye:
    - Un título que indica que es el objetivo secreto
    - La descripción del objetivo
    - El número de identificación del objetivo

 */
