import { Component } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-obs-multiplos-valores',
  imports: [],
  templateUrl: './obs-multiplos-valores.html',
  styleUrl: './obs-multiplos-valores.css',
})
export class ObsMultiplosValores {
  todosOsNumeros$ = new Observable((observer) => {
    observer.next(1);
    observer.next(2);
    observer.next(3);
    observer.next(4);
    observer.next(5);
    observer.next(6);
    observer.complete();

    setTimeout(() => observer.next(7), 10000);
  });

  todosOsNumeros2$ = new Observable((observer) => {
    observer.next(1);
    observer.next(2);
    observer.next(3);
    observer.next(4);
    observer.next(5);
    observer.next(6);

    setTimeout(() => observer.next(7), 1000);
  });

  todosOsNumeros2Subs!: Subscription;

  ngOnInit() {
    // this.todosOsNumeros$.subscribe((numero) =>
    //   console.log('Número: ', numero));

    this.todosOsNumeros2Subs = this.todosOsNumeros2$.subscribe((numero) =>
      console.log('Número: ', numero),
    );

    // subscription.unsubscribe();
  }

  ngOnDestroy() {
    this.todosOsNumeros2Subs?.unsubscribe();
  }
}
