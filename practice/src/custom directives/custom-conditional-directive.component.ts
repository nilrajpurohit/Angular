import { Directive, Input, OnInit, TemplateRef, ViewContainerRef } from "@angular/core";

@Directive({
    selector: '[customCon]'
})

export class CustomConditionalDirective implements OnInit {
    constructor(private templateRef: TemplateRef<any>, private viewContainerRef: ViewContainerRef) {
    }
    ngOnInit(): void {
    }

    @Input() 
    set customCon(condition: boolean) {
        if (condition) {
            this.viewContainerRef.createEmbeddedView(
                this.templateRef
            );
        } else {
            this.viewContainerRef.clear();
        }
    }
}