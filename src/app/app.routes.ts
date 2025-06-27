import { Routes } from '@angular/router';

//import { NotFoundPage }      from './components/not-found/not-found-page.component';
//import {LoginComponent} from './features/login/login/login.component';
import {MenuPrincipalComponent} from './features/menuPrincipal/menu-principal/menu-principal.component';
import {IndexComponent} from './features/index/index.component';
import {UsuarioLoginComponent} from './features/usuario/usuario-login/usuario-login.component';
import {MapaComponent} from './features/mapa/mapa/mapa.component';
import {UsuarioRegistroComponent} from './features/usuario/usuario-registro/usuario-registro.component';
import {ReglasComponent} from './features/help/reglas/reglas.component';
import {CrearPartidaComponent} from './features/partida/crear-partida/crear-partida.component';
import {SidebarComponent} from './features/partida/partida-sidebar/sidebar.component';
import {HeaderComponent} from './features/header/header/header.component';

export const routes: Routes = [
  { path: '', component: IndexComponent },
  { path: 'login',   component: UsuarioLoginComponent },
  { path: 'MenuPrincipal', component: MenuPrincipalComponent },
  { path: 'partida', component: MapaComponent },
  { path: 'registro', component: UsuarioRegistroComponent },
  { path: 'reglas', component: ReglasComponent },
  { path: 'crearPartida', component: CrearPartidaComponent },
  { path: 'partida-sidebar', component: SidebarComponent },
  { path: 'header', component: HeaderComponent },
  //{ path: '**',      component: NotFoundPage }  hacer Not found
];
