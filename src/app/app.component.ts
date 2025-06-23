import { Component } from '@angular/core';
import {DummyFormatterPipe} from './shared/pipes/dummy-formatter.pipe';
import {DummyType} from './core/enums/dummy-type';
import {HighlightDummyDirective} from './shared/directives/highlight-dummy.directive';
import {DummyComponent} from './features/dummy/dummy/dummy.component';
import {MapaComponent} from './features/mapa/mapa/mapa.component';
//import {LoginComponent} from './features/login/login/login.component';
import {MenuPrincipalComponent} from './features/menuPrincipal/menu-principal/menu-principal.component';
import {IndexComponent} from './features/index/index.component';
import {RouterOutlet} from '@angular/router';
import {UsuarioLoginComponent} from './features/usuario/usuario-login/usuario-login.component';

@Component({
  selector: 'app-root',
  imports: [DummyComponent, MapaComponent, MenuPrincipalComponent, IndexComponent, RouterOutlet, UsuarioLoginComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
}
