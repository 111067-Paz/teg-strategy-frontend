import {Component, EventEmitter, Input, Output} from '@angular/core';
import {PaisJugadorDto} from '../../../core/models/PaisJugadorDto';

@Component({
  selector: 'app-partida-sidebar',
  imports: [],
  templateUrl: './partida-sidebar.component.html',
  styleUrl: './partida-sidebar.component.css'
})
export class PartidaSidebarComponent {

  @Input() phase!: "PAISES" | "ACCIONES" | 'EJERCITOS' | "OBJETIVO";
  @Input() paisesList: PaisJugadorDto[] = [];
  @Input() ejercitosRestantes: number = 0;

  @Output() territoryOk = new EventEmitter<unknown>();
  @Output() finishTurn = new EventEmitter<unknown>();
  @Output() countrySelected = new EventEmitter<PaisJugadorDto>();
  @Output() incorporateArmy   = new EventEmitter<void>();
  @Output() attack            = new EventEmitter<void>();
  @Output() regroup           = new EventEmitter<void>();
  @Output() defensiveTrade    = new EventEmitter<void>();
  @Output() requestCard       = new EventEmitter<void>();
  @Input() disabled!: boolean;

  onTerritoryOk()  { this.territoryOk.emit();  this.phase;}
  onFinishTurn()   { this.finishTurn.emit(); }
  onCountryClick(pais: PaisJugadorDto) {this.countrySelected.emit(pais);}
  onIncorporate()    { this.incorporateArmy.emit(); }
  onAttack()         { this.attack.emit(); }
  onRegroup()        { this.regroup.emit(); }
  onDefensiveTrade() { this.defensiveTrade.emit(); }
  onRequestCard()    { this.requestCard.emit(); }
}
