import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject } from 'rxjs';

@Injectable({providedIn: 'root'})

export class CommunicateService {
    commonTitleSubject = new Subject<string>();
    commonTitle$ = this.commonTitleSubject.asObservable();
    constructor() { }

    setCommonTitle(title: string): void {
        this.commonTitleSubject.next(title);
    }
}