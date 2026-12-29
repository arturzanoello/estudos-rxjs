import { Component } from '@angular/core';
import { filter, Observable } from 'rxjs';

@Component({
  selector: 'app-mod-fluxo-observable',
  imports: [],
  templateUrl: './mod-fluxo-observable.html',
  styleUrl: './mod-fluxo-observable.css',
})
export class ModFluxoObservable {
  todosOsNumeros$ = new Observable<number>((observer) => {
    observer.next(1);
    observer.next(2);
    observer.next(3);
    observer.next(4);
    observer.next(5);
    observer.next(6);

    observer.complete();
  });

  numerosImpares$ = this.todosOsNumeros$.pipe(filter((numero) => numero % 2 !== 0));
  numerosPares$ = this.todosOsNumeros$.pipe(filter((numero) => numero % 2 === 0));

  ngOnInit() {
    this.numerosImpares$.subscribe((numeroImpar) => console.log('Número ímpar: ', numeroImpar));

    this.numerosPares$.subscribe((numeroPar) => console.log('Número par: ', numeroPar));

    console.log('=====================================');

    // Código imperativo, não é o ideal
    this.todosOsNumeros$.subscribe((numero) => {
      const NUMERO_PAR = numero % 2 === 0;
      if (NUMERO_PAR) {
        console.log('Número par: ', numero);
      }
    });
  }
}
