import { Component } from '@angular/core';
import { catchError, EMPTY, Observable } from 'rxjs';

@Component({
  selector: 'app-catch-error-empty',
  imports: [],
  templateUrl: './catch-error-empty.html',
  styleUrl: './catch-error-empty.css',
})
export class CatchErrorEmpty {
  todosOsNumeros$ = new Observable<number>((observer) => {
    observer.next(1);
    observer.next(2);

    observer.error();

    observer.next(4);
  }).pipe(
    catchError(() => {
      return EMPTY;
    }),
  );

  ngOnInit() {
    this.todosOsNumeros$.subscribe({
      next: (numero) => {
        console.log('Número: ', numero);
      },
      complete: () => {
        console.log('Finalizou a comunicação.');
      },
    });
  }
}
