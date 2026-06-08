import { Component, ViewChild, ViewChildren, QueryList } from '@angular/core';
import { ChildComponent } from './child.component';
import { ChildBComponent } from './childB.component';
import { CommunicateService } from './communicate.service';

@Component({
    selector: 'parent-comp',
    imports: [ChildComponent, ChildBComponent],
    template: `
    <h2>Parent Component</h2>
    <h2>{{ childTitle + ' text from parent component'}}</h2>
    <child-comp [(title)]="childTitle" (titleChange)="changeTitleInChild($event)" #child></child-comp>
    <child-b-comp #child>
        <p>This paragraph comes from Parent Component.</p>
        <button>Button from Parent</button>
    </child-b-comp>
    `
})

export class ParentComponent {
    childTitle: string = 'Child Component';
    commonChildTitle: string = 'This is common title from service';
    @ViewChild(ChildComponent) childComp !: ChildComponent;
    @ViewChildren('child') children !: QueryList<ChildComponent>;
    constructor (private communicate: CommunicateService) {
        console.log(this.commonChildTitle);
    }

    ngAfterViewInit() {
        setTimeout(() => {
            this.communicate.setCommonTitle(this.commonChildTitle);
            console.log('From VeiwChild Component: ' + this.childComp.commonTitle);
            this.children.forEach((child) => {
                console.log(`From ViewChildren: ${child.commonTitle}`);
            })
        }, 1000);
    }

    changeTitleInChild(title: string): void {
        console.log(title);
    }
}