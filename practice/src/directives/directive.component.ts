import {Component, OnInit} from '@angular/core';
import {NgClass, NgStyle} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {HighlightDirective} from './highlight.directive';
type User = {id:number, name:string, age:number};
type  Role = 'admin' | 'user' | 'guest';
@Component({
    selector: 'app-directive',
    imports:[NgClass, NgStyle, FormsModule, HighlightDirective],
    templateUrl:'./directive.component.html',
    styles: [`.highlight {
        background-color: yellow;
    }`]
})
export class DirectiveComponent implements OnInit {
    title:string = 'Directive Component';
    isLoggedIn:boolean = true;
    users:User[] = [
        {id:1, name:'John', age:30},
        {id:2, name:'Jane', age:25},
        {id:3, name:'Doe', age:35}
    ];
    userRole:Role = 'admin';
    isHighlighted:boolean = true;
    username:string = 'John Doe';
    ngOnInit(): void {
        console.log('DirectiveComponent initialized');
    }
}