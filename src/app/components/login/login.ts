import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private router = inject(Router);
  private auth = inject(AuthService);

  erro = signal('');

  entrar(email: string, password: string) {
    this.erro.set('');

    this.auth.login({ email, password }).subscribe({
      next: () => this.router.navigate(['/sidebar']),
      error: (e) => {
        console.error(e);
        this.erro.set('Não foi possível entrar (erro ' + e.status + ').');
      },
    });
  }
}