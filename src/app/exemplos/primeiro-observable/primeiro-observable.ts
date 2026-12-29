import { Component } from '@angular/core';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-primeiro-observable',
  imports: [],
  templateUrl: './primeiro-observable.html',
  styleUrl: './primeiro-observable.css',
})
export class PrimeiroObservable {
  listaSimples$ = of([1, 2, 3, 4, 5, 6]);

  listaSimples2$ = new Observable((observer) => {
    observer.next('Felipe');
    observer.complete();
  });

  ngOnInit() {
    this.listaSimples$.subscribe((listaDeNumeros) =>
      console.log('Lista de Números: ', listaDeNumeros),
    );

    this.listaSimples2$.subscribe((listaDeNumeros) =>
      console.log('Lista de Números 2: ', listaDeNumeros),
    );
  }
}
