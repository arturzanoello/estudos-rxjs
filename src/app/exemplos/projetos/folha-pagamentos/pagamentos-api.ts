import { Injectable } from '@angular/core';
import { concatMap, delay, map, Observable, of, throwError } from 'rxjs';

export interface IFuncionario {
  id: number;
  nome: string;
  selecionado: boolean;
  status: 'pendente' | 'processando' | 'pago' | 'erro';
}

export interface IPagamentoResponse {
  mensagem: string;
  funcionario: Partial<IFuncionario>;
}

@Injectable({
  providedIn: 'root',
})
export class PagamentosApi {
  getFuncionarios(): Observable<IFuncionario[]> {
    const tempoAleatorio = Math.floor(Math.random() * 4000) + 1000;

    console.log('tempo Aleatório: ', tempoAleatorio);

    if (tempoAleatorio > 4000) {
      return of([
        { id: 0, nome: 'Ana Clara' },
        { id: 1, nome: 'Luiz Carlos' },
        { id: 2, nome: 'Rodrigo Silva' },
        { id: 3, nome: 'Ricardo Alves' },
      ]).pipe(
        delay(tempoAleatorio),
        map((funcionarios) => {
          return funcionarios.map(
            (funcionario) =>
              ({
                ...funcionario,
                selecionado: true,
                status: 'pendente',
              }) as IFuncionario,
          );
        }),
      );
    } else {
      return of(true).pipe(
        delay(2000),
        concatMap(() => throwError(() => 'Ocorreu um erro sistêmico.')),
      );
    }
  }

  pagarFuncionario(funcionario: IFuncionario): Observable<IPagamentoResponse> {
    const tempoAleatorio = Math.floor(Math.random() * 4000) + 1000;

    const responseSucesso: IPagamentoResponse = {
      mensagem: 'Funcionário pago com sucesso!',
      funcionario: {
        id: funcionario.id,
        nome: funcionario.nome,
      },
    };

    const responseErro = {};

    return of(responseSucesso).pipe(
      delay(tempoAleatorio),
      map((pagamentoResponse) => {
        const { id, nome } = pagamentoResponse.funcionario;

        if (id === 2) {
          throw {
            mensagem: `Erro ao processar pagamento de ${nome}`,
            funcionario: {
              id,
              nome,
            },
          };
        }

        return responseSucesso;
      }),
    );
  }
}
