import {Injectable} from '@angular/core'; 
export interface User {
    id: number;
    name: string;
}
@Injectable({
    providedIn: 'root'
})
export class UserService {
    private users: User[] = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' }
    ];
    getUsers(): User[] {
        return this.users;
    }
    setUsers(users: User[]): void {
        this.users = users;
    }
    addUser(name: string): void {
        const user: User = { id: this.users.length + 1, name };
        this.users.push(user);
    }
}