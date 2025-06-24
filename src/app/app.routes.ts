import { Routes } from '@angular/router';

//import { NotFoundPage }      from './components/not-found/not-found-page.component';
//import {LoginComponent} from './features/login/login/login.component';
import {MenuPrincipalComponent} from './features/menuPrincipal/menu-principal/menu-principal.component';
import {IndexComponent} from './features/index/index.component';
import {UsuarioLoginComponent} from './features/usuario/usuario-login/usuario-login.component';
import {MapaComponent} from './features/mapa/mapa/mapa.component';
import {UsuarioRegistroComponent} from './features/usuario/usuario-registro/usuario-registro.component';
import {ReglasComponent} from './features/help/reglas/reglas.component';
import {CreditosComponent} from './features/help/creditos/creditos.component';

export const routes: Routes = [
  { path: '', component: IndexComponent },
  { path: 'login',   component: UsuarioLoginComponent },
  { path: 'MenuPrincipal', component: MenuPrincipalComponent },
  { path: 'partida', component: MapaComponent },
  { path: 'registro', component: UsuarioRegistroComponent },
  { path: 'reglas', component: ReglasComponent },
  { path: 'creditos', component: CreditosComponent },
  //{ path: '**',      component: NotFoundPage }  hacer Not found
];
