import {Component, inject, OnInit} from '@angular/core';
import {PartidaDto} from '../../../core/models/Partida';
import {PartidaService} from '../../../core/services/partida.service';
import {Router} from '@angular/router';
import {AuthService} from '../../../core/services/auth.service';

interface PlayerDto {
  id: number;
  nombre: string;
  avatarUrl: string;
}

@Component({
  selector: 'app-lobby',
  imports: [],
  templateUrl: './lobby.component.html',
  styleUrl: './lobby.component.css'
})
export class LobbyComponent implements OnInit {
  partida: PartidaDto | null = null;
  players: PlayerDto[] = [];
  token: string = '';
  copyMsg = '';

  private authService = inject(AuthService);
  private partidaService = inject(PartidaService);
  private router = inject(Router);

  ngOnInit() {
    this.partida = this.authService.getCurrentPartida();
    if (!this.partida) {
      alert("No hay partida en curso");
      this.router.navigate(['/menu_principal']);
      return;
    }
    this.token = this.partida.token;

    if (this.partida.jugadores && Array.isArray(this.partida.jugadores)) {
      this.players = this.partida.jugadores.map((j, i) => ({
        id: i,
        nombre: j.nombre,
        avatarUrl: j.esBot ? '/assets/images/soldado.png' : '/assets/images/soldado2.png'
      }));
    }
  }

  copyToken() {
    navigator.clipboard.writeText(this.token)
      .then(() => {
        this.copyMsg = 'Token copiado';
        setTimeout(() => this.copyMsg = '', 2000);
      })
      .catch(() => alert("Error al copiar token"));
  }

  iniciarPartida() {
    if (!this.partida) return;
    console.log(this.partida);
    this.partidaService.iniciarPartida(this.partida.id).subscribe({
      next: (respuesta) => {
        this.router.navigate(['/partida_layout']);
      },
      error: () => alert('No se pudo iniciar la partida')
    });
  }
}
