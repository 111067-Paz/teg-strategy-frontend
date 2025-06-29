import {Component, Input} from '@angular/core';
import {CommonModule} from '@angular/common';
import {JugadorPartidaDto} from '../../../core/models/JugadorDto';

@Component({
  selector: 'app-jugadores-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './jugadores-info.component.html',
  styleUrls: ['./jugadores-info.component.css']
})
export class JugadoresInfoComponent {
  @Input() jugadores!: JugadorPartidaDto[];
}

/*
Este componente:
1. Muestra una lista de todos los jugadores
2. Para cada jugador muestra:
    - Su nombre con el color asignado
    - La cantidad de países que controla
    - Su estado (activo/inactivo)
 */
