import { Component } from "@angular/core";
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from "@angular/forms";
import { JsonPipe } from "@angular/common";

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
    selector: 'reactive-form',
    imports: [ReactiveFormsModule, JsonPipe],
    templateUrl: './reactive.component.html',
    styles: ``
})

export class ReactiveFormComponent {
    userForm = new FormGroup({
        firstname: new FormControl('', Validators.required),
        lastname: new FormControl('', Validators.required),
        email: new FormControl('', Validators.required),
        address: new FormGroup({
            city: new FormControl('', Validators.required),
            state: new FormControl('', Validators.required),
            country: new FormControl('', Validators.required),
            zipcode: new FormControl('', Validators.required)
        }),
        married: new FormControl(false, Validators.required)
    })

    saveForm(): void {
        if(this.userForm.valid) {
            console.log(this.userForm.value)
        }
    }
}