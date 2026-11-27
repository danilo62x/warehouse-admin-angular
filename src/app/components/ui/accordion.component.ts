import { ChangeDetectionStrategy, Component, OnInit, TemplateRef, input, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from './icon-base.component';

export interface AccordionItem {
  title: string;
  icon?: string;
  content: TemplateRef<unknown> | string;
}

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="divide-y divide-[var(--tx-border)] overflow-hidden rounded-xl border border-themed surface-card">
      @for (item of items(); track item.title; let i = $index) {
        @let isOpen = open().includes(i);
        <div>
          <button
            type="button"
            [attr.aria-expanded]="isOpen"
            (click)="toggle(i)"
            class="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-heading transition hover:bg-gray-50 dark:hover:bg-gray-800/50"
          >
            <span class="flex items-center gap-2.5">
              @if (item.icon) { <app-icon [name]="item.icon" [size]="18" class="text-muted" /> }
              {{ item.title }}
            </span>
            <app-icon
              name="chevron-down"
              [size]="18"
              class="text-muted transition-transform duration-300"
              [class.rotate-180]="isOpen"
            />
          </button>
          <div
            class="grid transition-all duration-300 ease-in-out"
            [style.gridTemplateRows]="isOpen ? '1fr' : '0fr'"
          >
            <div class="overflow-hidden">
              <div class="px-4 pb-4 text-sm text-body">
                @if (isTemplate(item.content)) {
                  <ng-container [ngTemplateOutlet]="item.content" />
                } @else {
                  {{ item.content }}
                }
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AccordionComponent implements OnInit {
  items = input.required<AccordionItem[]>();
  multiple = input(false);
  /** Indexes initially open */
  defaultOpen = input<number[]>([]);

  protected open = signal<number[]>([]);

  ngOnInit() {
    this.open.set(this.defaultOpen());
  }

  protected isTemplate(c: TemplateRef<unknown> | string): c is TemplateRef<unknown> {
    return c instanceof TemplateRef;
  }

  toggle(idx: number) {
    this.open.update((prev) => {
      const isOpen = prev.includes(idx);
      if (this.multiple()) {
        return isOpen ? prev.filter((i) => i !== idx) : [...prev, idx];
      }
      return isOpen ? [] : [idx];
    });
  }
}
