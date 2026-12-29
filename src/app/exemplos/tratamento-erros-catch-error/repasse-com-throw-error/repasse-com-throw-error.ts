import { Component } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Component({
  selector: 'app-repasse-com-throw-error',
  imports: [],
  templateUrl: './repasse-com-throw-error.html',
  styleUrl: './repasse-com-throw-error.css',
})
export class RepasseComThrowError {
  statusUsuario$ = new Observable<any>((observer) => {
    observer.error({ status: 500 });
  }).pipe(
    catchError((erro) => {
      if (erro.status === 401) {
        return throwError(() => 'Não autorizado!');
      }

      return throwError(() => 'Erro inesperado!');
    }),
  );

  ngOnInit() {
    this.statusUsuario$.subscribe({
      error: (message: string) => {
        console.log('Mensagem para o usuário: ', message);
      },
    });
  }
}
