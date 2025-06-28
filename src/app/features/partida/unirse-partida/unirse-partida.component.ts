import {Component, inject, OnInit} from '@angular/core';
import {FormsModule, NgForm} from '@angular/forms';
import {Router} from '@angular/router';
import {PartidaService} from '../../../core/services/partida.service';
import {CommonModule} from '@angular/common';
import {HttpParams} from '@angular/common/http';

@Component({
  selector: 'app-unirse-partida',
  imports: [
    FormsModule, CommonModule
  ],
  templateUrl: './unirse-partida.component.html',
  styleUrl: './unirse-partida.component.css'
})
export class UnirsePartidaComponent implements OnInit {
  token = '';
  idUser = 0;
  errorMsg = '';

  private partidaService = inject(PartidaService);
  private router = inject(Router);

  ngOnInit(): void {

  }

  volver() {
    this.router.navigate(['/menu_principal'])
  }

  unirme(form: NgForm) {
    if (form.invalid) {
      alert("Ingrese el token de la partida para continuar.");
      return;
    }
    this.partidaService.unirseAPartida(this.token, this.idUser).subscribe({
      next: () => {

      },
      error: () => {
        alert("La partida no se encuentra ")
      }

    })
  }
}
