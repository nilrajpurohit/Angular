import { Component } from '@angular/core';

@Component({
    selector: 'card-comp',
    template: `
        <div class="card">
            <header><ng-content select="[header]"></ng-content></header>
            <header><ng-content select=".header"></ng-content></header>
            <main><ng-content></ng-content></main>
            <footer><ng-content select="[footer]"></ng-content></footer>
            <footer><ng-content select="#footer"></ng-content></footer>
        </div>
    `,
    styles: `
        .card {
            width: 250px !important;
            text-align: center;
            padding: 10px;
            border: 1px solid black;
        }
    `
})

export class CardComponent {
    constructor() { }
}