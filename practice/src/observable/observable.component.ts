import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subscription, of, from } from 'rxjs';

@Component({
  selector: 'observable-app',
  template: `<h1>Check the console for observable output</h1>`,
})

export class ObservableComponent implements OnInit, OnDestroy {
  private subscriptions = new Subscription();
  ngOnInit(): void {
    this.ofObservable();
    this.fromObservable();
    this.promiseObservable();
    this.customObservable();
  }

  ofObservable(): void {
    // 1. Create observable from static values
    const roles$ = of('Admin', 'Editor', 'User');
    const rolesSub = roles$.subscribe(role => {
      console.log('Role:', role);
    });
    this.subscriptions.add(rolesSub);
  }

  fromObservable(): void {
    // 2. Create observable from an array
    const userIds$ = from([101, 102, 103]);
    const userIdsSub = userIds$.subscribe(id => {
      console.log('User ID:', id);
    });
    this.subscriptions.add(userIdsSub);
  }

  promiseObservable(): void {
    // 3. Create observable from a Promise
    const userPromise = fetch(
      'https://jsonplaceholder.typicode.com/users/1'
    ).then(res => res.json());
    const user$ = from(userPromise);
    const userSub = user$.subscribe(user => {
      console.log('User Data:', user);
    });
    this.subscriptions.add(userSub);
  }

  customObservable(): void {
    // 4. Create a custom observable
    const countdown$ = new Observable<number>(subscriber => {
      let count = 3;
      const intervalId = setInterval(() => {
        subscriber.next(count);
        count--;
        if (count < 0) {
          subscriber.complete();
          clearInterval(intervalId);
        }
      }, 1000);
      return () => {
        clearInterval(intervalId);
        console.log('Countdown stopped');
      };
    });
    const countdownSub = countdown$.subscribe({
      next: value => console.log('Countdown:', value),
      complete: () => console.log('Done!')
    });
    this.subscriptions.add(countdownSub);
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe(); // Unsubscribe from all subscriptions
    console.log('All subscriptions cleaned up');
  }
}