import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { concatWith, endWith, ignoreElements, interval, map, take, timer } from 'rxjs';

@Component({
  selector: 'app-end-with',
  imports: [],
  template: `
    <div>
      <h3>Status da Operação:</h3>
      <p>Status atual: {{ statusUpload() }}</p>
    </div>
  `,
  styleUrl: './end-with.css',
})
export class EndWith {
  progressoDaApi$ = interval(2000).pipe(
    take(4),
    map((pedaco) => `Enviando pedaço ${pedaco + 1}`),
    concatWith(timer(2000).pipe(ignoreElements())),
    endWith('Arquivo salvo com sucesso!'),
  );

  statusUpload = toSignal(this.progressoDaApi$, { initialValue: 'Preparando...' });

  ngOnInit() {
    this.progressoDaApi$.subscribe((resposta) => console.log(resposta));
  }
}
