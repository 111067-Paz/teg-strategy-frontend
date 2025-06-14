import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Objetivo } from '../../../core/models/class/Objetivo';

@Component({
  selector: 'app-objetivo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './objetivo.component.html',
  styleUrls: ['./objetivo.component.css']
})
export class ObjetivoComponent {
  @Input() objetivo!: Objetivo;
}

/*
Este componente:
1. Muestra el objetivo secreto del jugador
2. Incluye:
    - Un título que indica que es el objetivo secreto
    - La descripción del objetivo
    - El número de identificación del objetivo

 */
