import { Component } from "@angular/core";
import { CustomDirective } from './custom-directive.component';
import { CustomConditionalDirective } from "./custom-conditional-directive.component";

@Component({
    selector: 'parent-custom-directive',
    imports: [CustomDirective, CustomConditionalDirective],
    template: `<h3 [customDirective]="'pink'" *customCon="isLoggedIn">With Custom Directive!</h3>`,
    styles: ``
})

export class ParentCustomDirectiveComp { 
    isLoggedIn: boolean = true;
}
