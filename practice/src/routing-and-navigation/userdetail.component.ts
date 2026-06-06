import { Component } from '@angular/core';
import { User, HttpService } from '../services-and-dependency-injection/http.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
    standalone: true,
    selector: 'user-detail',
    template: `
        <h2 id="userdetail">User Detail</h2>
        @if(!userDetails.id) {
            <p>User Not Found</p>
        } @else {
            <p>Name: {{ userDetails.name }}</p>
            <p>Email: {{ userDetails.email }}</p>
            <p>Phone: {{ userDetails.phone }}</p>
            <p>Website: {{ userDetails.website }}</p>
            <p>Company: {{ userDetails.company.name }}</p>
            <p>Street: {{ userDetails.address.street }}</p>
            <p>Suite: {{ userDetails.address.suite }}</p>
            <p>City: {{ userDetails.address.city }}</p>
            <p>Zipcode: {{ userDetails.address.zipcode }}</p>    
        }
    `
})

export class UserDetailComponent {
    userDetails: User = {} as User;
    constructor(private router: Router, private userService: HttpService, private route: ActivatedRoute){
        console.log('Create UserDetail Component');
        this.route.params.subscribe(params => {
            const userId = params['id'];
            this.userService.getUser(`https://jsonplaceholder.typicode.com/users/${userId}`).subscribe({
                next: (data: User) => {
                    console.log('user data', data);
                    this.userDetails = data;
                },
                error: (err) => {
                    console.log(err);
                    this.router.navigate(['/users']);
                }
            });
        });
    }
    ngOnDestroy() {
        console.log('UserDetailComponent destroyed');
    }
}