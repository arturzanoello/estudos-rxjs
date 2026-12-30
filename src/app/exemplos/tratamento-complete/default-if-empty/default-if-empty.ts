import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { concatMap, defaultIfEmpty, delay, filter, from, map, of } from 'rxjs';

@Component({
  selector: 'app-default-if-empty',
  imports: [],
  template: `
    <div>
      <h3>Painel de avisos:</h3>

      <p class="text-red-500 font-bold">{{ mensagemUrgente() }}</p>
    </div>
  `,
})
export class DefaultIfEmpty {
  private notificacoes = [
    { id: 1, tipo: 'info', texto: 'Atualização do sistema amanhã.' },
    { id: 2, tipo: 'promocao', texto: 'Sua assinatura ganhou 10% de desconto.' },
    { id: 3, tipo: 'urgente', texto: 'A conta de luz está atrasada!' },
    { id: 4, tipo: 'urgente', texto: 'A conta de internet está atrasada!' },
  ];

  buscaUrgencias$ = from(this.notificacoes).pipe(
    filter((notificacao) => notificacao.tipo === 'urgente'),
    map((notificacao) => notificacao.texto),
    // Para CADA pacote que chegar, crie uma mini-esteira. Espere ESSA mini-esteira terminar, e então pegue o próximo pacote"
    concatMap((textoNotificacao) => of(textoNotificacao).pipe(delay(2000))),
    defaultIfEmpty('Tudo tranquilo por aqui! Nenhuma urgência.'),
  );

  mensagemUrgente = toSignal(this.buscaUrgencias$, {
    initialValue: 'Analisando mensagens...',
  });
}
