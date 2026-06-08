import { Component } from '@angular/core';
import { CommunicateService } from './communicate.service';

@Component({
    selector: 'child-b-comp',
    template: `<h3>{{ commonTitle }}</h3>
    <ng-content></ng-content>`
})

export class ChildBComponent {
    commonTitle:string = '';
    constructor (private communicate: CommunicateService) {
        this.communicate.commonTitle$.subscribe((title) => {
            console.log(title);
            this.commonTitle = title;
        })
    }
}