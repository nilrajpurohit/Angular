import { Component } from "@angular/core";
import { User, HttpService } from "../services-and-dependency-injection/http.service";
import { Router, ActivatedRoute } from "@angular/router";

@Component({
    selector: 'users-fragment',
    template:`
    <div>
        <div id="usersList">
            <h2>Users List:</h2>
            <ul>
                @if(users.length > 0) {
                    @for(user of users; track user.id) {
                        <li (click)="getUserDetails(user.id)">{{user.name}}</li>
                    }
                } @else {
                    <li>Users mot found.</li>
                }
            </ul>
        </div>
        <div id="userDetails">
            <h2>User Details:</h2>
            @if(userDetails && userDetails.id) {
                <p>Name: {{ userDetails.name }}</p>
                <p>Email: {{ userDetails.email }}</p>
                <p>Phone: {{ userDetails.phone }}</p>
                <p>Website: {{ userDetails.website }}</p>
                <p>Company: {{ userDetails.company.name }}</p>
                <p>Street: {{ userDetails.address.street }}</p>
                <p>Suite: {{ userDetails.address.suite }}</p>
                <p>City: {{ userDetails.address.city }}</p>
                <p>Zipcode: {{ userDetails.address.zipcode }}</p>   
            } @else {
                <p>To get user details select one user from above list.</p>
            }
        </div>
    </div>
    `,
    styles: `
        div#usersList {
            height: 100vh;
        }
        li {
            color: blue;
            cursor: pointer;
        }
    `
})

export class UsersFragment {
    users:User[] = [];
    userDetails:User|undefined = undefined;
    constructor(private http:HttpService, private router:Router, private route: ActivatedRoute) {
        this.route.queryParams.subscribe((params) => {
            let id = params['userId'] ? Number(params['userId']) : 0;
            if(id !== 0) {
                this.http.getUser(`https://jsonplaceholder.typicode.com/users/${id}`).subscribe({
                    next:(data) => {
                        this.userDetails = data;
                    },
                    error: (error) => {
                        console.warn(error);
                    }
                })
                this.route.fragment.subscribe((fragment) => {
                    if(fragment) {
                        console.log("Fragment: "+ fragment);
                        document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth', block: 'start'});
                    }
                })
            }
        })
        this.http.getUsers('https://jsonplaceholder.typicode.com/users').subscribe({
            next:(data) => {
                this.users = data;
            },
            error: (error) => {
                console.warn(error);
            }
        })
    }
    getUserDetails(id:number) {
        this.router.navigate(['/users-fragment/user'], {
            fragment: 'userDetails',
            queryParams: {
                userId: id
            }
        })
    }
}