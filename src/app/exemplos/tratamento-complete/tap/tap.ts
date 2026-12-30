import { Component, signal } from '@angular/core';
import { delay, finalize, of, tap } from 'rxjs';

@Component({
  selector: 'app-tap',
  imports: [],
  template: `
    <button
      class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded"
      (click)="fazerLogin()"
      [disabled]="carregando()"
    >
      {{ carregando() ? 'Autenticando...' : 'Entrar' }}
    </button>

    @if (usuarioLogado()) {
      <h3>Usuário logado: {{ usuarioLogado() }}</h3>
    }
  `,
})
export class Tap {
  carregando = signal(false);
  usuarioLogado = signal('');

  fazerLogin() {
    this.carregando.set(true);

    const respostaDaApiMock = { nome: 'Felipe', token: 'eyJhGci...' };

    of(respostaDaApiMock)
      .pipe(
        delay(2000),
        tap((resposta) => localStorage.setItem('meu_token', resposta.token)),
        finalize(() => this.carregando.set(false)),
      )
      .subscribe((respostaApi) => this.usuarioLogado.set(respostaApi.nome));
  }
}
