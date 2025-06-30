import { Component } from '@angular/core';
import {MapaComponent} from './features/mapa/mapa/mapa.component';
//import {LoginComponent} from './features/login/login/login.component';
import {MenuPrincipalComponent} from './features/menuPrincipal/menu-principal/menu-principal.component';
import {IndexComponent} from './features/index/index.component';
import {RouterOutlet} from '@angular/router';
import {UsuarioLoginComponent} from './features/usuario/usuario-login/usuario-login.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
}
