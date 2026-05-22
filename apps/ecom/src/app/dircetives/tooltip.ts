import { Directive, HostListener, Input, Renderer2, ElementRef } from '@angular/core';

@Directive({
  selector: '[appTooltip]',
  standalone: true
})
export class Tooltip {
  @Input() tooltipText = '';
  private tooltip?: HTMLElement;

  constructor(
    private renderer: Renderer2,
    private el: ElementRef<HTMLElement>
  ) { }

  @HostListener('mouseenter')
  onMouseOver() {
    if (!this.tooltip) {
      console.log('show tooltip');
      this.showTooltip();
      this.renderer.addClass(this.tooltip, 'show');
    }
  }

  @HostListener('mouseleave')
  onMouseOut() {
    if (this.tooltip) {
      console.log('hide tooltip');
      this.hideTooltip();
    }
  }

  private showTooltip() {
    this.tooltip = this.renderer.createElement('span');
    this.renderer.appendChild(
      this.tooltip,
      this.renderer.createText(this.tooltipText || '')
    )
  // append inside host so component/global styles (eg. styles.scss .tooltip) apply
  this.renderer.appendChild(this.el.nativeElement, this.tooltip);
  this.renderer.addClass(this.tooltip, 'tooltip');
  // this.renderer.setStyle(this.el.nativeElement, 'position', this.el.nativeElement.style.position || 'relative');
  //   this.renderer.setStyle(this.tooltip, 'position', 'absolute');
  //   this.renderer.setStyle(this.tooltip, 'bottom', '100%');          // above the host
  //   this.renderer.setStyle(this.tooltip, 'left', '50%');
  //   this.renderer.setStyle(this.tooltip, 'transform', 'translateX(-50%)');
  //   this.renderer.setStyle(this.tooltip, 'margin-bottom', '6px');
  //   this.renderer.setStyle(this.tooltip, 'background', '#111827');
  //   this.renderer.setStyle(this.tooltip, 'color', '#fff');
  //   this.renderer.setStyle(this.tooltip, 'padding', '4px 8px');
  //   this.renderer.setStyle(this.tooltip, 'border-radius', '4px');
  //   this.renderer.setStyle(this.tooltip, 'font-size', '12px');
  //   this.renderer.setStyle(this.tooltip, 'z-index', '9999');
  }

  hideTooltip() {
    if (this.tooltip && this.tooltip.parentNode) {
      this.renderer.removeChild(this.el.nativeElement, this.tooltip);
      // clear reference so tooltip can be re-created on next hover
      this.tooltip = undefined;
    }
  }

}
