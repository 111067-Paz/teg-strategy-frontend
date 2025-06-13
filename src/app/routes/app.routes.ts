import { Routes } from '@angular/router';
import {ReglasComponent} from '../features/help/reglas/reglas.component';
import {CreditosComponent} from '../features/help/creditos/creditos.component';

export const routes: Routes = [
  { path: 'reglas', component: ReglasComponent },
  { path: 'creditos', component: CreditosComponent },
];
