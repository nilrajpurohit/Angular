import {Component} from '@angular/core';
@Component({
    selector: 'app-no-auth',
    template: `
        <h2>401 Unauthorized</h2>
        <p>User is not authenticated!</p>
    `
})
export class NoAuthComponent {}