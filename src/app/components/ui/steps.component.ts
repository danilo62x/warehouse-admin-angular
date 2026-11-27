import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IconComponent } from './icon-base.component';

export interface Step {
  label: string;
  description?: string;
}

@Component({
  selector: 'app-steps',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="flex w-full items-start">
      @for (s of steps(); track s.label; let i = $index, last = $last) {
        @let n = i + 1;
        @let done = n < current();
        @let active = n === current();
        <li class="flex items-start" [class.flex-1]="!last">
          <div class="flex flex-col items-center">
            <button
              type="button"
              [disabled]="!clickable()"
              (click)="onChange.emit(n)"
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition"
              [class]="
                (clickable() ? 'cursor-pointer ' : 'cursor-default ') +
                (done
                  ? 'border-brand-500 bg-brand-500 text-white'
                  : active
                    ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                    : 'border-themed bg-card-bg text-muted surface-card')
              "
            >
              @if (done) {
                <app-icon name="check" [size]="18" [strokeWidth]="2.5" />
              } @else {
                {{ n }}
              }
            </button>
            <div class="mt-2 max-w-[8rem] text-center">
              <p class="text-xs font-medium" [class]="active || done ? 'text-heading' : 'text-muted'">{{ s.label }}</p>
              @if (s.description) { <p class="mt-0.5 text-[11px] text-muted">{{ s.description }}</p> }
            </div>
          </div>
          @if (!last) {
            <div class="mt-5 h-0.5 flex-1 rounded-full transition" [class]="done ? 'bg-brand-500' : 'bg-gray-200 dark:bg-gray-700'"></div>
          }
        </li>
      }
    </ol>
  `,
})
export class StepsComponent {
  steps = input.required<Step[]>();
  /** 1-based index of the current step */
  current = input.required<number>();
  onChange = output<number>();

  /** Whether step buttons are interactive (mirrors React's `!!onChange`) */
  clickable = input(true);
}
