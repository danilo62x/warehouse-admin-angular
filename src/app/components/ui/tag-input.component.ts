import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-tag-input',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="flex min-h-11 flex-wrap items-center gap-1.5 rounded-lg border border-themed bg-white px-2 py-1.5 transition focus-within:border-brand-300 focus-within:shadow-[0_0_0_4px_rgba(70,95,255,0.12)] dark:bg-gray-900"
    >
      @for (t of value(); track t) {
        <span
          class="inline-flex items-center gap-1 rounded-md bg-brand-50 py-1 pl-2 pr-1 text-xs font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-400"
        >
          {{ t }}
          <button
            type="button"
            [attr.aria-label]="'Remover ' + t"
            (click)="removeTag(t)"
            class="rounded p-0.5 text-brand-500 transition hover:bg-brand-100 hover:text-brand-700 dark:hover:bg-brand-500/25"
          >
            <app-icon name="x" [size]="12" [strokeWidth]="2.5" />
          </button>
        </span>
      }
      <input
        [value]="text()"
        [placeholder]="value().length === 0 ? placeholder() : ''"
        (input)="text.set($any($event.target).value)"
        (keydown)="handleKey($event)"
        (blur)="addTag(text())"
        class="h-7 min-w-[6rem] flex-1 bg-transparent px-1 text-sm text-body outline-none placeholder:text-muted"
      />
    </div>
  `,
})
export class TagInputComponent {
  value = input.required<string[]>();
  placeholder = input('Adicionar…');
  /** max number of tags allowed */
  max = input<number>();
  onChange = output<string[]>();

  protected text = signal('');

  addTag(raw: string) {
    const t = raw.trim();
    if (!t || this.value().includes(t)) return;
    const max = this.max();
    if (max != null && this.value().length >= max) return;
    this.onChange.emit([...this.value(), t]);
    this.text.set('');
  }

  removeTag(t: string) {
    this.onChange.emit(this.value().filter((v) => v !== t));
  }

  handleKey(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      this.addTag(this.text());
    } else if (e.key === 'Backspace' && this.text() === '' && this.value().length > 0) {
      this.removeTag(this.value()[this.value().length - 1]);
    }
  }
}
