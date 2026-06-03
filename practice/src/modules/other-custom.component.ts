import {Component} from '@angular/core';

@Component({
    selector: 'app-other-custom',
    template: `<h1>{{title}}</h1>`,
    styles: `h1 { color: blue; }`
})

export class OtherCustomComponent {
    title = 'Other Custom Component';
}