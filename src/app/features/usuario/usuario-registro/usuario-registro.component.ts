import { Component } from '@angular/core';
import {Router, RouterLink, RouterModule} from '@angular/router';
import {LoginDto, UsuarioRegistrarDto, UsuarioRequestDto, UsuarioResponseDto} from '../../../core/models/Usuario';
import {UsuarioService} from '../../../core/services/usuario.service';
import {FormsModule, Validators} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-usuario-registro',
  imports: [
    RouterLink,
    FormsModule,
    RouterModule,
    CommonModule
  ],
  templateUrl: './usuario-registro.component.html',
  styleUrl: './usuario-registro.component.css'
})
export class UsuarioRegistroComponent {
  usuario: UsuarioRegistrarDto = {
    nickName: '',
    contrasenia: '',
    email: ''
  };
  contrasenia2: string = "";
  errorMessage: string | null = null;
  showSuccess = false;

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) { }

  registrar(): void {
    this.errorMessage = null;

    if (!this.usuario.email || !this.usuario.contrasenia) {
      this.errorMessage = 'Por favor, introduce tu email y contraseña.';
      return;
    }
    if (!this.contrasenia2 || !this.usuario.contrasenia) {
      this.errorMessage = 'Por favor, repite la contraseña';
      return;
    }
    if (this.contrasenia2 != this.usuario.contrasenia) {
      this.errorMessage = 'Las contraseñas deben coincidir';
      return;
    }
    if (!this.usuario.nickName || this.usuario.nickName == '') {
      this.errorMessage = 'El nickname no puede estar vacío';
      return;
    }

    this.usuarioService.crearUsuario(this.usuario).subscribe({
      next: (response: UsuarioResponseDto) => {
        console.log('Registro exitoso:', response);
        this.showSuccess = true;
        setTimeout(() => {
          speechSynthesis.speak(new SpeechSynthesisUtterance("¡El usuario se ha registrado con éxito!"));

          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (error) => {
        console.error('Error al registrarse:', error);
        this.errorMessage = 'Error al registrarse';
        if (error.status === 404) {
          this.errorMessage = 'El servicio de login no está disponible.';
        } else if (error.status === 409) {
          this.errorMessage = `Ya existe un usuario con el email ${this.usuario.email}`;
        }
      }
    });
  }
}
