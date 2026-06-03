import {Directive, ElementRef, Input, HostBinding, HostListener} from '@angular/core';
@Directive({
    selector: '[appColor]',
    standalone: true
})
export class HighlightDirective {
    constructor(private el: ElementRef) {}
    @Input() set appColor(color: string) {
        this.el.nativeElement.style.backgroundColor = color;
    }
    
    @HostBinding('style.cursor') cursor = 'pointer';
    @HostListener('click')
    onClick() {
        console.log('Clicked');
    }
}