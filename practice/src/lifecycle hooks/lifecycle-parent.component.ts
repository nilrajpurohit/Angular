import { Component } from '@angular/core';
import { LifeCycleHooksComponent } from './lifecycle-hooks.component';
@Component({
    selector: 'life-cycle-parent',
    imports: [LifeCycleHooksComponent],
    template: `<life-cycle-hooks [(title)]="title"></life-cycle-hooks>`
})
export class LifeCycleParentComponent {
    title: string = '';
    constructor() { }
    ngOnInit() { }
    titleChange():void {
        this.title = "LifeCycle Hooks";
    }
}