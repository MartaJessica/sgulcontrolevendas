import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Sidebar } from './components/sidebar/sidebar';
import { Login } from './components/login/login';



export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'about', component: About},
    { path: 'sidebar', component: Sidebar},
    { path: 'home', component: Login},
    
  

    

];
