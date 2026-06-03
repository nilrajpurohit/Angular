import {Component, OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms';

type User = {
    name: string;
    avatarUrl: string;
    address: {
        city: string;
        country: string;
    } | null | undefined;
    nickname?: string;
}

@Component({
    selector: 'app-data-binding',
    standalone: true,
    imports: [FormsModule],
    templateUrl: './data-binding.component.html',
})

export class DataBindingComponent implements OnInit {
    title: string = 'Data Binding Component';
    user: User = {
        name: 'John Doe',
        avatarUrl: 'https://example.com/avatar.jpg',
        address: {
            city: 'New York',
            country: 'USA'
        },
        nickname: 'JD'
    };
    isLoading: boolean = true;
    searchQuery: string = '';
    ngOnInit(): void {
        console.log('DataBindingComponent initialized');
    }
    onSubmit():void {
        console.log('Form submitted');
    }
    onInput(event: Event): void {
        const input = event.target as HTMLInputElement;
        console.log('Input value:', input.value);
    }
    logValue(input: string): void {
        console.log('Current input:', input);
    }
}