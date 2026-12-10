import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Sidebar } from './components/sidebar/sidebar';


@Component({
  imports: [RouterOutlet,Header,Home,About,Sidebar], 
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Sgul-controle-vendas');
}
