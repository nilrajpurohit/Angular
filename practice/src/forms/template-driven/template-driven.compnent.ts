import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
interface User {
    firstname: string;
    lastname: string;
    email: string;
    address: {
        city: string,
        state: string,
        country: string,
        zipcode: string
    },
    married: false
}
@Component({
    selector: 'template-driven-form',
    imports: [FormsModule, JsonPipe],
    templateUrl: './template-driven.component.html',
    styles: `
        input.ng-invalid.ng-touched {
            border: 2px solid red;
        }
    `
})

export class TemplateDriven {
    user:User = {
        firstname: '',
        lastname: '',
        email: '',
        address: {
            city: '',
            state: '',
            country: '',
            zipcode: ''
        },
        married: false
    }

    constructor () {}
    saveForm ():void {
        console.log(this.user);
    }
}