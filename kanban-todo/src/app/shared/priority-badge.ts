import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';
import { TaskPriority } from '../models/task';

@Directive({
  selector: '[appPriorityBadge]',
  standalone: true,
})
export class PriorityBadgeDirective implements OnChanges {
  @Input() appPriorityBadge: TaskPriority | null = null;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    const classes = ['priority-low', 'priority-medium', 'priority-high'];
    classes.forEach(c => this.renderer.removeClass(this.el.nativeElement, c));

    if (!this.appPriorityBadge) {
      return;
    }

    const cls = `priority-${this.appPriorityBadge}`;
    this.renderer.addClass(this.el.nativeElement, cls);
  }
}
