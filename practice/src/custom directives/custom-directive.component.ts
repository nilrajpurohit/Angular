import { Directive, ElementRef, Renderer2, HostListener, HostBinding, Input, input, OnInit } from "@angular/core";

@Directive({
    selector: '[customDirective]'
})

export class CustomDirective implements OnInit {
    @Input() 
    customDirective = 'yellow';
    constructor(private element: ElementRef, private render: Renderer2) {
    }

    ngOnInit() {
        const directiveElement = this.element.nativeElement as HTMLElement;
        console.log(directiveElement);
        this.render.setStyle(directiveElement, 'backgroundColor', this.customDirective);
        // directiveElement.style.backgroundColor = this.customDirective;
    }

    @HostListener('mouseenter')
    mouseEnter() {
        this.render.setStyle(
            this.element.nativeElement,
            'backgroundColor',
            'blue'
        );
    }

    @HostListener('mouseleave')
    mouseLeave() {
        this.render.removeStyle(
        this.element.nativeElement,
        'backgroundColor'
        );
    }

    @HostBinding('style.color')
    color = 'red';
}