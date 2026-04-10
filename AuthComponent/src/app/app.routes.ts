import { Routes } from '@angular/router';
import { Login } from '../Auth/login/login';
import { Register } from '../Auth/register/register';

export const routes: Routes = [
    {
        path: 'login', component: Login
    },
    {
        path: 'register', component: Register
    },
    {
        path: '', redirectTo: 'login', pathMatch: 'full'
    },
    
];
