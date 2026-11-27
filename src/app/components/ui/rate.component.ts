import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-rate',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="inline-flex items-center gap-0.5" role="radiogroup">
      @for (n of stars(); track n) {
        @let filled = n <= display();
        <button
          type="button"
          [disabled]="readonly()"
          [attr.aria-label]="n + ' de ' + max()"
          (click)="onClick(n)"
          (mouseenter)="onEnter(n)"
          (mouseleave)="onLeave()"
          class="transition"
          [class]="readonly() ? 'cursor-default' : 'cursor-pointer hover:scale-110'"
        >
          <app-icon
            name="star"
            [size]="size()"
            [class]="filled ? 'fill-warning-400 text-warning-400' : 'fill-transparent text-gray-300 dark:text-gray-600'"
          />
        </button>
      }
    </div>
  `,
})
export class RateComponent {
  value = input.required<number>();
  max = input(5);
  size = input(24);
  readonly = input(false);
  onChange = output<number>();

  protected hover = signal(0);
  protected display = computed(() => this.hover() || this.value());
  protected stars = computed(() => Array.from({ length: this.max() }, (_, i) => i + 1));

  onClick(n: number) {
    if (!this.readonly()) this.onChange.emit(n);
  }

  onEnter(n: number) {
    if (!this.readonly()) this.hover.set(n);
  }

  onLeave() {
    if (!this.readonly()) this.hover.set(0);
  }
}
