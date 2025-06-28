import {Component, OnInit} from '@angular/core';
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
export class LobbyComponent  implements  OnInit{
  token = 'ABC-123-DEF';
  players: PlayerDto[] = [
    { id: 1, nombre: 'Juancito', avatarUrl: '/assets/images/soldado.png' },
    { id: 2, nombre: 'Martita',  avatarUrl: '/assets/images/soldado3.png' },
  ];
  copyMsg = '';

  ngOnInit() {

  }

  copyToken() {
    navigator.clipboard.writeText(this.token)
      .then(() => {
        this.copyMsg = 'Token copiado';
        setTimeout(() => this.copyMsg = '', 2000);
      });
  }

  iniciarPartida() {
    alert('¡Arrancando la partida!');

  }
}
