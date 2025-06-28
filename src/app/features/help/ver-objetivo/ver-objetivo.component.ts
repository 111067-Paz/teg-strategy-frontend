import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-ver-objetivo',
  imports: [],
  templateUrl: './ver-objetivo.component.html',
  styleUrl: './ver-objetivo.component.css'
})
export class VerObjetivoComponent {

  @Input() visible = false;
  @Input() objetivo = '';
  @Output() closeModal = new EventEmitter<void>();

  onClose() {
    this.closeModal.emit();
  }
}
