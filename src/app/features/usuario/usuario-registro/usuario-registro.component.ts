import { Component } from '@angular/core';
import {Router, RouterLink, RouterModule} from '@angular/router';
import {LoginDto, UsuarioRequestDto, UsuarioResponseDto} from '../../../core/models/class/Usuario';
import {UsuarioService} from '../../../core/services/usuario.service';
import {FormsModule} from '@angular/forms';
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
  usuario: UsuarioRequestDto = {
    email: '',
    contrasenia: '',
    nickName: 'null'
  };
  contrasenia2: string = "";
  errorMessage: string | null = null;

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

    this.usuarioService.crearUsuario(this.usuario).subscribe({
      next: (response: UsuarioResponseDto) => {
        console.log('Registro exitoso:', response);
        this.router.navigate(['/MenuPrincipal']);
      },
      error: (error) => {
        console.error('Error al registrarse:', error);
        this.errorMessage = 'Error al registrarse';
        if (error.status === 401) {
          this.errorMessage = 'Credenciales inválidas. Inténtalo de nuevo.';
        } else if (error.status === 404) {
          this.errorMessage = 'El servicio de login no está disponible.';
        }
      }
    });
  }
}
