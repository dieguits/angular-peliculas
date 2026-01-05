import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  input,
} from '@angular/core';

@Directive({
  selector: 'h2[appMyDirective]',
  standalone: true,
})
export class MyDirectiveDirective {
  highlight = input.required<string>();
  private el = inject(ElementRef);
  private original: string = 'black';

  @HostListener('mouseenter')
  onMouseEnter() {
    this.el.nativeElement.style.color = this.highlight();
    this.el.nativeElement.style.padding = '10px';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.el.nativeElement.style.color = this.original;
    this.el.nativeElement.style.padding = '0px';

    setInterval(() => {
      console.log('');
    }, 233);
  }
}
