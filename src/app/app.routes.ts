import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Pnf } from './pages/pnf/pnf';
import { EMIcalc } from './pages/emicalc/emicalc';

export const routes: Routes = [
    {
        path:'',component:LandingPage
    },
    {
        path:'login',component:Login
    },
    {
        path:'register',component:Register
    },
     {
        path:'emi',component:EMIcalc
    },
    {
        path:'**',component:Pnf
    }
    
];
