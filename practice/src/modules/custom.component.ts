import {Component} from '@angular/core';

@Component({
    selector: 'app-custom',
    template: `<h1>{{title}}</h1>`,
    styles: `h1 { color: blue; }`
})
export class CustomComponent {
    title = 'Custom Component';
}