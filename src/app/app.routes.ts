import { Routes } from '@angular/router';

//import { NotFoundPage }      from './components/not-found/not-found-page.component';
//import {LoginComponent} from './features/login/login/login.component';
import {MenuPrincipalComponent} from './features/menuPrincipal/menu-principal/menu-principal.component';

export const routes: Routes = [
  { path: '',        redirectTo: 'Login',   pathMatch: 'full' },
//  { path: 'Login',   component: LoginComponent },
  { path: 'MenuPrincipal', component: MenuPrincipalComponent },
  //{ path: '**',      component: NotFoundPage }  hacer Not found
];
