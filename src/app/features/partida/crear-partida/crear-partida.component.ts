import {Component, EventEmitter, inject, Input, OnInit, Output} from '@angular/core';
import {PartidaService} from '../../../core/services/partida.service';
import {Router, RouterLink} from '@angular/router';
import {FormsModule, NgForm} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {CrearPartidaDto, PartidaResponseDto} from '../../../core/models/interfaces/partidaResponse.dto';
import {AuthService} from '../../../core/services/auth.service';
import {PartidaDto} from '../../../core/models/class/Partida';


@Component({
  selector: 'app-crear-partida',
  imports: [
    FormsModule, CommonModule
  ],
  templateUrl: './crear-partida.component.html',
  styleUrl: './crear-partida.component.css'
})
export class CrearPartidaComponent implements OnInit {

  crearPartidaDto: CrearPartidaDto = {
    nombre: '',
    contraBots: false,
    dificultadBot: '',
    cantidadBots: 0,
    idUsuarioCreador: 0
  }

  private partidaService = inject(PartidaService);
  private router: Router = inject(Router);
  private authService = inject(AuthService);

  ngOnInit(): void {
    const userId=this.authService.getUserId();
    if(!userId) {
      alert('No estás logueado');
      this.router.navigate(['/login']);
      return;
    }
    this.crearPartidaDto.idUsuarioCreador = userId;
    this.crearPartidaDto.dificultadBot = 'Novato'
  }

  volver() {
    this.router.navigate(['/menu_principal'])
  }

  crearPartidas(form: NgForm) {
    if (form.invalid) {
      alert("Complete los campos para continuar.");
      return;
    }
    if(!this.crearPartidaDto.contraBots){
      this.crearPartidaBots();
    }else{
      this.goLobby();
    }

  }
  goLobby(){
    this.router.navigate(['/lobby'])
  }

  crearPartidaBots() {
    this.partidaService.crearPartida(this.crearPartidaDto).subscribe({
      next: (partida: PartidaDto) => {
        this.authService.setCurrentPartida(partida);
        this.router.navigate(['/lobby', partida.token]);

      },
      error: err => {
        console.error("error creando partida", err)
        alert("No se puede crear la partida")
      }
    })
  }

}
