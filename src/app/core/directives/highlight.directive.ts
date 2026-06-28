import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  OnInit,
  Renderer2,
  inject,
} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true,
})
export class HighlightDirective implements OnInit {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  @Input('appHighlight') highlightColor = '#fef08a';

  ngOnInit(): void {
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.25s ease');
    this.renderer.setAttribute(this.el.nativeElement, 'data-interactive', 'true');
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', this.highlightColor);
    this.renderer.setAttribute(this.el.nativeElement, 'data-highlighted', 'true');
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.removeStyle(this.el.nativeElement, 'background-color');
    this.renderer.removeAttribute(this.el.nativeElement, 'data-highlighted');
  }
}
