import { Component, signal } from '@angular/core';
import { delay, finalize, tap, throwError } from 'rxjs';

@Component({
  selector: 'app-finalize',
  imports: [],
  template: `
    <div>
      <h3>Editar Perfil</h3>
      <button
        class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded"
        (click)="salvarDados()"
        [disabled]="salvando()"
      >
        {{
          salvando()
            ? 'Salvando...'
            : status() === 'sucesso'
              ? 'Sucesso ao salvar'
              : status() === 'erro'
                ? 'Erro ao salvar'
                : 'Salvar Perfil'
        }}
      </button>
    </div>
  `,
  styleUrl: './finalize.css',
})
export class Finalize {
  salvando = signal(false);
  status = signal<'inicio' | 'sucesso' | 'erro'>('inicio');

  salvarDados() {
    this.salvando.set(true);

    // of({ mensagem: 'Perfil atualizado com sucesso!' })
    throwError(() => 'Servidor indisponível')
      .pipe(
        delay(2000),
        tap({
          next: () => this.status.set('sucesso'),
          error: () => this.status.set('erro'),
        }),
        finalize(() => {
          this.salvando.set(false);
        }),
      )
      .subscribe({
        next: (resposta) => console.log('Sucesso: ', resposta),
        error: (erro) => console.log('Erro: ', erro),
      });
  }
}
