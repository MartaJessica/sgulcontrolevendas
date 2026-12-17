import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Sidebar } from './components/sidebar/sidebar';
import { Login } from './components/login/login';


@Component({
  imports: [RouterOutlet,Home,About,Sidebar, Login], 
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Sgul-controle-vendas');
}
