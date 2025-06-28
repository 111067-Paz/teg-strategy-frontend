import {Component, OnInit} from '@angular/core';
import {Router, RouterLink, RouterModule} from '@angular/router';
import {LoginDto} from '../../../core/models/class/Usuario';
import {UsuarioService} from '../../../core/services/usuario.service';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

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
    login: '',
    contrasenia: ''
  };

  errorMessage: string | null = null;

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) { }

  login(): void {
    this.errorMessage = null;

    if (!this.loginDto.login || !this.loginDto.contrasenia) {
      this.errorMessage = 'Por favor, introduce tu email y contraseña.';
      return;
    }

    // this.usuarioService.login(this.loginDto).subscribe({
    //   next: (response: LoginDto) => {
    //     console.log('Login exitoso:', response);
    //     this.router.navigate(['/MenuPrincipal']);
    //   },
    //   error: (error) => {
    //     console.error('Error al iniciar sesión:', error);
    //     this.errorMessage = 'Error al iniciar sesión. Verifica tus credenciales.';
    //     if (error.status === 401) {
    //       this.errorMessage = 'Credenciales inválidas. Inténtalo de nuevo.';
    //     } else if (error.status === 404) {
    //       this.errorMessage = 'El servicio de login no está disponible.';
    //     }
    //   }
    // });
  }
}
