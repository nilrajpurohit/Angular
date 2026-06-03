import { Component, OnInit } from "@angular/core";
import { UpperCasePipe, LowerCasePipe, TitleCasePipe, CurrencyPipe, DecimalPipe, PercentPipe, DatePipe, SlicePipe, JsonPipe, AsyncPipe, KeyValuePipe} from "@angular/common";
import { RepeatPipe } from "./repeat.pipe";

@Component({
    selector: 'app-pipe',
    imports:[ UpperCasePipe, LowerCasePipe, TitleCasePipe, CurrencyPipe, DecimalPipe, PercentPipe, DatePipe, SlicePipe, JsonPipe, AsyncPipe, KeyValuePipe, RepeatPipe],
    templateUrl: './pipe.component.html',
    styles: [``],
})

export class PipeComponent implements OnInit {
    title:string = 'Pipe Component';
    amount:number = 500;
    today:Date = new Date();
    user:{
        name: string;
        age: string;
        role: string;
    } = {
        name: "Joe Dan",
        age: "30",
        role: "admin"
    }
    promiseUser:Promise<string> = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('User is Joe Dan!');
        }, 2000);
    });
    ngOnInit(): void {
        console.log('Pipe Component Initialized');
    }
}