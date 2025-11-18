import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighLight]',
  standalone: true
})
export class HighLightDirective {

  @Input() appHighLight = 'blue';
  constructor(private el: ElementRef) { }

  @HostListener('mouseenter') onMouseEnter(){
    this.highLight(this.appHighLight);
  }

  @HostListener('mouseleave') onMouseLeave(){
    this.highLight('');
  }

  private highLight(color:string){
    this.el.nativeElement.style.backgroundColor = color 
  }

}
