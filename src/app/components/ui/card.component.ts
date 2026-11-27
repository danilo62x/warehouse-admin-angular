import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="surface-card rounded-2xl border shadow-theme-sm">
      @if (title || hasHeaderSlot) {
        <header class="flex items-center justify-between gap-3 border-b border-themed px-5 py-4 md:px-6">
          <div class="flex items-center gap-3">
            @if (icon) {
              <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <app-icon [name]="icon" [size]="18" />
              </span>
            }
            <div>
              @if (title) { <h3 class="text-base font-semibold text-heading">{{ title }}</h3> }
              @if (subtitle) { <p class="mt-0.5 text-xs text-muted">{{ subtitle }}</p> }
            </div>
          </div>
          <ng-content select="[card-toolbar]" />
        </header>
      }
      <div [class]="bodyClass">
        <ng-content />
      </div>
      <ng-content select="[card-footer]" />
    </section>
  `,
})
export class CardComponent {
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() icon?: string;
  @Input() bodyClass = 'p-5 md:p-6';
  @Input() hasHeaderSlot = false;
}
