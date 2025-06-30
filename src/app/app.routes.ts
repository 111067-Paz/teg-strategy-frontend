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
import {PartidaSidebarComponent} from './features/partida/partida-sidebar/partida-sidebar.component';
import {HeaderComponent} from './features/header/header/header.component';
import {PartidaLayoutComponent} from './features/partida/partida-layout/partida-layout.component';
import {VerObjetivoComponent} from './features/help/ver-objetivo/ver-objetivo.component';
import {LobbyComponent} from './features/menuPrincipal/lobby/lobby.component';
import {UnirsePartidaComponent} from './features/partida/unirse-partida/unirse-partida.component';
import {VerTarjetaPaisComponent} from './features/help/ver-tarjeta-pais/ver-tarjeta-pais.component';

export const routes: Routes = [
  { path: '', component: IndexComponent },
  { path: 'login',   component: UsuarioLoginComponent },
  { path: 'menu_principal', component: MenuPrincipalComponent },
  { path: 'lobby', component:  LobbyComponent },
  { path: 'partida', component: MapaComponent },
  { path: 'partida_layout', component: PartidaLayoutComponent },
  { path: 'registro', component: UsuarioRegistroComponent },
  { path: 'reglas', component: ReglasComponent },
  { path: 'crear_partida', component: CrearPartidaComponent },
  { path: 'unirse_partida', component: UnirsePartidaComponent },
  { path: 'partida_sidebar', component: PartidaSidebarComponent },
  { path: 'ver_objetivo', component: VerObjetivoComponent},
  { path: 'header', component: HeaderComponent },
  { path: 'ver_tarjeta_pais', component: VerTarjetaPaisComponent},
  //{ path: '**',      component: NotFoundPage }  hacer Not found
];
