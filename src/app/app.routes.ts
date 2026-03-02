import { Routes } from '@angular/router';
import { HomeComponent } from './comps/home/home.component';
import { LoginComponent } from './comps/login/login.component';
import { GradeCalculatorComponent } from './comps/grade-calculator/grade-calculator.component';
import { Interpolation } from './databinding/interpolation/interpolation.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },  
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'interpolation', component: Interpolation },
  { path: 'grade-calculator', component: GradeCalculatorComponent }
];
