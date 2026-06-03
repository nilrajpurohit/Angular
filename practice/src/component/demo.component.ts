import {Component, OnInit} from '@angular/core';
import {NgFor} from '@angular/common';
@Component({
    selector: 'app-demo',
    standalone: true,
    imports: [NgFor],
    templateUrl: './demo.component.html',
})
export class DemoComponent implements OnInit {
    title:string = 'Demo Component';
    items:string[] = ['Angular', 'React', 'Vue'];
    ngOnInit(): void {
        console.log('DemoComponent initialized');
    }
}