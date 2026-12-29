import { Component } from '@angular/core';
import { catchError, Observable } from 'rxjs';

@Component({
  selector: 'app-plano-b',
  imports: [],
  templateUrl: './plano-b.html',
  styleUrl: './plano-b.css',
})
export class PlanoB {
  todosOsNumeros$ = new Observable<number>((observer) => {
    observer.next(1);
    observer.next(2);

    observer.error();
  }).pipe(
    catchError(() => {
      return new Observable<number>((observer) => {
        observer.next(3);
        observer.next(4);
      });
    }),
  );

  ngOnInit() {
    this.todosOsNumeros$.subscribe({
      next: (numero) => {
        console.log('Número: ', numero);
      },
      error: () => {
        console.log('Ocorreu um erro.');
      },
    });
  }
}
