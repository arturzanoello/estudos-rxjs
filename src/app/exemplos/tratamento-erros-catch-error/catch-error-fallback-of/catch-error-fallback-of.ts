import { Component } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';

@Component({
  selector: 'app-catch-error-fallback-of',
  imports: [],
  templateUrl: './catch-error-fallback-of.html',
  styleUrl: './catch-error-fallback-of.css',
})
export class CatchErrorFallbackOf {
  todosOsNumeros$ = new Observable<number>((observer) => {
    observer.next(1);
    observer.next(2);

    observer.error('ERRO');
  }).pipe(
    catchError(() => {
      return of(3);
    }),
  );

  ngOnInit() {
    this.todosOsNumeros$.subscribe({
      next: (numero) => {
        console.log('Número: ', numero);
      },
      error: (erro) => {
        console.log('Ocorreu um erro: ', erro);
      },
      complete: () => {
        console.log('Completou a comunicação');
      },
    });
  }
}
