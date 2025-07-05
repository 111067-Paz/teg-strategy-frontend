import {Component, OnInit} from '@angular/core';
import {Router, RouterLink, RouterModule} from '@angular/router';
import {LoginDto, UsuarioResponseDto} from '../../../core/models/Usuario';
import {UsuarioService} from '../../../core/services/usuario.service';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../../core/services/auth.service';

@Component({
  selector: 'app-usuario-login',
  imports: [
    FormsModule,
    RouterLink,
    RouterModule,
    CommonModule
  ],
  templateUrl: './usuario-login.component.html',
  styleUrl: './usuario-login.component.css'
})
export class UsuarioLoginComponent{

  loginDto: LoginDto = {
    email: '',
    contrasenia: ''
  };

  errorMessage: string | null = null;

  constructor(
    private usuarioService: UsuarioService,
    private router: Router, private auth : AuthService
  ) { }

  login(): void {
    this.errorMessage = null;

    if (!this.loginDto.email || !this.loginDto.contrasenia) {
      this.errorMessage = 'Por favor, introduce tu email y contraseña.';
      return;
    }

    this.usuarioService.login(this.loginDto).subscribe({
      next: (response: UsuarioResponseDto) => {
        console.log('Login exitoso:', response);
        this.auth.setUserId(response.id)
        speechSynthesis.speak(
          new SpeechSynthesisUtterance("¡Bienvenido"+response.nickName+"!")
        );

        this.router.navigate(['/menu_principal']);
      },
      error: (error) => {
        console.error('Error al iniciar sesión:', error);
        this.errorMessage = 'Error al iniciar sesión. Verifica tus credenciales.';
        if (error.status === 401) {
          this.errorMessage = 'Credenciales inválidas. Inténtalo de nuevo.';
        } else if (error.status === 404) {
          this.errorMessage = 'El servicio de login no está disponible.';
        }
      }
    });
  }
}
