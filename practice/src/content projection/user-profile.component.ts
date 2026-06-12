import { Component } from '@angular/core';
import { CardComponent } from './card.component';

@Component({
    selector: 'user-profile',
    imports: [CardComponent],
    template: `
        <card-comp>
            <h3>Nil Rajpurohit</h3>
            <p>Welcome Back!</p>
            <h2 header>User Profile:</h2>
            <h2 class="header">User Details:</h2>
            <button footer>Save Profile</button>
            <button id="footer">Cancel</button>
        </card-comp>
    `
})

export class UserProfileComponent {
    constructor() { }
}