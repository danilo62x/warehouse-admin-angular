import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type Variant = 'line' | 'circle' | 'rect';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="animate-pulse bg-gray-200 dark:bg-gray-700"
      [class]="shape() + ' ' + (hasDims() ? '' : defaults()) + ' ' + className()"
      [style.width]="widthStyle()"
      [style.height]="heightStyle()"
    ></div>
  `,
})
export class SkeletonComponent {
  variant = input<Variant>('line');
  width = input<string | number>();
  height = input<string | number>();
  className = input('');

  protected shape = computed(() =>
    this.variant() === 'circle' ? 'rounded-full' : this.variant() === 'rect' ? 'rounded-xl' : 'rounded-md',
  );

  protected defaults = computed(() =>
    this.variant() === 'circle' ? 'h-10 w-10' : this.variant() === 'rect' ? 'h-24 w-full' : 'h-3.5 w-full',
  );

  protected hasDims = computed(() => this.width() != null || this.height() != null);

  protected widthStyle = computed(() => {
    const w = this.width();
    if (w == null) return null;
    return typeof w === 'number' ? `${w}px` : w;
  });

  protected heightStyle = computed(() => {
    const h = this.height();
    if (h == null) return null;
    return typeof h === 'number' ? `${h}px` : h;
  });
}
