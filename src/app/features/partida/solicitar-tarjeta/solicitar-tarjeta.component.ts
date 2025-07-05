import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {TarjetaPaisDto} from '../../../core/models/TarjetaPaisDto';

@Component({
  selector: 'app-solicitar-tarjeta',
  imports: [],
  templateUrl: './solicitar-tarjeta.component.html',
  styleUrl: './solicitar-tarjeta.component.css'
})
export class SolicitarTarjetaComponent {
  private http = inject(HttpClient);
  @Input() visible = false;
  @Input() tarjeta: TarjetaPaisDto | null = null;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}

