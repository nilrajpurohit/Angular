import { Component, SimpleChanges, Input, Output, EventEmitter } from '@angular/core';
@Component({
    selector: 'life-cycle-hooks',
    template: `<h2>{{title}}</h2>
    <button (click)="changeTitle()">Change Title</button>
    `
})
export class LifeCycleHooksComponent {
    @Input() title: string = '';
    @Output() titleChange = new EventEmitter<string>();
    constructor() {
        console.log("From Constructor");
    }
    ngOnChanges(changes: SimpleChanges): void {
        if(changes['title']) {
            console.log(`From ngOnChanges after title change.`);

            // console.log('Previous value:', changes['title'].previousValue);
            // console.log('Current value:', changes['title'].currentValue);
            // console.log('First change:', changes['title'].firstChange);

            // Object.keys(changes).forEach(key => {
            //     const change = changes[key];

            //     console.log(`${key} changed`);
            //     console.log('Previous:', change.previousValue);
            //     console.log('Current:', change.currentValue);
            // });
        }
    }
    ngOnInit(): void {
        console.log('From ngOnInit');
    }
    ngDoCheck(): void {
        console.log('From ngDoCheck');
    }
    ngAfterContentInit(): void {
        console.log('From ngAfterContentInit');
    }
    ngAfterContentChecked(): void {
        console.log('From ngAfterContentChecked');
    }
    ngAfterViewInit(): void {
        console.log('From ngAfterViewInit');
    }
    ngAfterViewChecked(): void {
        console.log('From ngAfterViewChecked');
    }
    ngOnDestroy(): void {
        console.log('From ngOnDestroy');
    }
    changeTitle():void {
        this.title = "LifeCycle Hooks";
        this.titleChange.emit(this.title);
    }
}