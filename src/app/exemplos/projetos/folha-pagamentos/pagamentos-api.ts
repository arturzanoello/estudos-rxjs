import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, concatMap, delay, map, Observable, of, throwError } from 'rxjs';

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
    // Número entre 1000ms e 5000ms
    const tempoAleatorio = Math.floor(Math.random() * 4000) + 1000;

    console.log('getFuncionarios(): ', tempoAleatorio);

    if (true) {
      return of<Partial<IFuncionario>[]>([
        { id: 0, nome: 'Ana Clara' },
        { id: 1, nome: 'Luiz Carlos' },
        { id: 2, nome: 'Rodrigo Silva' },
        { id: 3, nome: 'Ricardo Alves' },
      ]).pipe(
        delay(0),
        map((funcionarios: any) => {
          return funcionarios.map(
            (funcionario: any) =>
              ({ ...funcionario, selecionado: true, status: 'pendente' }) as IFuncionario,
          );
          return throwError(() => 'Ocorreu um erro ao carregar a lista de funcionários.');
        }),
      );
    }
  }

  pagarFuncionario(funcionario: IFuncionario) {
    const responseSucesso: IPagamentoResponse = {
      mensagem: '✅ Funcionário pago com sucesso!',
      funcionario: {
        id: funcionario.id,
        nome: funcionario.nome,
      },
    };

    const simulacaoErroHttp = new HttpErrorResponse({
      error: {
        mensagem: 'Conta bloqueada.',
        codigoInterno: 'ERR_FUNC_400',
      },
      status: 400,
      statusText: 'Bad Request',
      url: 'https://api.suaempresa.com.br/v1/funcionarios/pagamento',
    });

    return of(responseSucesso).pipe(
      delay(2000),
      map((response) => {
        if (response.funcionario.id === 2) {
          throw simulacaoErroHttp;
        }

        return response;
      }),
      catchError((erro: HttpErrorResponse) => {
        return throwError(() => {
          const pagamentoResponseErro: IPagamentoResponse = {
            mensagem: erro.status === 400 ? erro.error.mensagem : 'Ocorreu um erro inesperado.',
            funcionario,
          };
          return pagamentoResponseErro;
        });
      }),
    );
  }
}
