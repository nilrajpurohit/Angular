import { Component } from "@angular/core";
import { User, HttpService } from '../services-and-dependency-injection/http.service';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({
    standalone: true,
    selector: 'app-user-list',
    imports: [RouterLink, RouterLinkActive, RouterOutlet],
    template: `
        <h2>User List</h2>
        <ul>
            @for(user of users; track user.id) {
                <li>
                    <a [routerLink]="['user', user.id]" routerLinkActive="active">{{ user.name }}</a>
                </li>
            }
        </ul>
        <router-outlet></router-outlet>
    `,
    styles: `.active { color: blue; font-weight: bold; }`
})
export class UserListComponent {
    users: User[] = [];
    constructor(private userService: HttpService) {
        console.log('Create UserList Component');
        this.userService.getUsers('https://jsonplaceholder.typicode.com/users').subscribe((data: User[]) => {
            this.users = data;
        });
    }
}