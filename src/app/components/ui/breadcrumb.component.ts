import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from './icon-base.component';

export interface Crumb {
  label: string;
  href?: string;
  icon?: string;
}

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Breadcrumb">
      <ol class="flex flex-wrap items-center gap-1.5 text-sm">
        @for (item of items(); track item.label; let i = $index, last = $last) {
          <li class="flex items-center gap-1.5">
            @if (item.href && !last) {
              <a
                [href]="item.href"
                class="inline-flex items-center gap-1.5 text-muted transition hover:text-brand-600 dark:hover:text-brand-400"
              >
                @if (item.icon) { <app-icon [name]="item.icon" [size]="15" /> }
                {{ item.label }}
              </a>
            } @else {
              <span
                [attr.aria-current]="last ? 'page' : null"
                class="inline-flex items-center gap-1.5"
                [class]="last ? 'font-medium text-heading' : 'text-muted'"
              >
                @if (item.icon) { <app-icon [name]="item.icon" [size]="15" /> }
                {{ item.label }}
              </span>
            }
            @if (!last) { <app-icon name="chevron-right" [size]="14" class="text-gray-400" /> }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class BreadcrumbComponent {
  items = input.required<Crumb[]>();
}
