import {Component} from '@angular/core';
import {User, UserService} from './user.service';
import {HttpService} from './http.service';
import {FormsModule} from '@angular/forms';
@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  imports: [FormsModule]
})
export class UserComponent {
    users: User[] = [];
    newUserName: string = '';
    constructor(private userService: UserService, private httpService: HttpService) {
        this.users = this.userService.getUsers();
    }
    addUser():void {
        this.userService.addUser(this.newUserName);
        this.users = this.userService.getUsers();
        this.newUserName = '';
    }
    getUsersFromApi(): void {
        this.httpService.getUsers('https://jsonplaceholder.typicode.com/users').subscribe(users => {
            let userList = [...this.users, ...users];
            this.users = userList;
            this.userService.setUsers(userList);
            console.log(this.users);
        });
    }
}