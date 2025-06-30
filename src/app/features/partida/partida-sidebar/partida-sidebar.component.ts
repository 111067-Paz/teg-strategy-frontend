import {Component, EventEmitter, Input, Output} from '@angular/core';
import {PaisJugadorDto} from '../../../core/models/PaisJugadorDto';

@Component({
  selector: 'app-partida-sidebar',
  imports: [],
  templateUrl: './partida-sidebar.component.html',
  styleUrl: './partida-sidebar.component.css'
})
export class PartidaSidebarComponent {

  @Input() phase!: "PAISES" | "ACCIONES" | "OBJETIVO";
  @Input() paisesList: PaisJugadorDto[] = [];

  @Output() territoryOk = new EventEmitter<unknown>();
  @Output() finishTurn = new EventEmitter<unknown>();
  @Output() takeObjective = new EventEmitter<unknown>();
  @Output() countrySelected = new EventEmitter<PaisJugadorDto>();

  onTerritoryOk()  { this.territoryOk.emit(); }
  onFinishTurn()   { this.finishTurn.emit(); }
  onTakeObjective(){ this.takeObjective.emit(); }

  onCountryClick(pais: PaisJugadorDto) {
    this.countrySelected.emit(pais);
  }
}
