import {Component, Inject, Input, OnInit} from '@angular/core';
import {EstadoPartida, PartidaResponseDto} from '../../../core/models/interfaces/partidaResponse.dto';
import {Partida, PartidaDto} from '../../../core/models/class/Partida';
import {PartidaService} from '../../../core/services/partida.service';
import {Router} from '@angular/router';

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
  player: PartidaResponseDto = {
    id: 0,
    nombre: '',
    token: '',
    estado: '' as EstadoPartida,
    usuarioCreador: {
      id: 0,
      nickName: '',
      token: '',
      email: '',
    },
    fechaCreada: [],
    jugadores: [],
  };
  // token = 'ABC-123-DEF';
  players: PlayerDto[] | null= null;

  //   {id: 1, nombre: 'Juancito', avatarUrl: '/assets/images/soldado.png'},
  //   {id: 2, nombre: 'Martita', avatarUrl: '/assets/images/soldado3.png'},
  // ];
  copyMsg = '';
  @Input() partidaId = 0
  private partidaService = Inject(PartidaService);
  private router = Inject(Router);

  ngOnInit() {
    // this.partidaService.obtenerPartidaPorId(partidaId).subscribe({
    //   next: () => {
    //
    //   },
    //   error: (err) => {
    //     console.log("error al obtener partida", err)
    //   }
    //})

  }

  copyToken() {
    navigator.clipboard.writeText(this.partidaService.token)
      .then(() => {
        this.copyMsg = 'Token copiado';
        setTimeout(() => this.copyMsg = '', 2000);
      });
  }

  iniciarPartida() {

    this.router.navigate(['/lobby'])
  }
}
