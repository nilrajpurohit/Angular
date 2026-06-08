import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommunicateService } from './communicate.service';

@Component({
    selector: 'child-comp',
    template: `<h2>{{ title }}</h2>
    <input type='text' [value]="title" (input)="sendMessage($event)"/><br/>
    <h3>{{ commonTitle }}</h3>`
})

export class ChildComponent {
    @Input() title: string = '';
    @Output() titleChange = new EventEmitter<string>();
    commonTitle:string = '';
    constructor (private communicate: CommunicateService) {
        this.communicate.commonTitle$.subscribe((title) => {
            console.log(title);
            this.commonTitle = title;
        })
    }
    sendMessage(event: Event) {
        const input = event.target as HTMLInputElement;
        console.log(input.value);
        this.title = input.value;
        this.titleChange.emit(input.value);
    }
}