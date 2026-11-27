import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="checked"
      [disabled]="disabled"
      (click)="toggle()"
      class="relative inline-flex shrink-0 items-center rounded-full transition"
      [class]="(size === 'sm' ? 'h-5 w-9 ' : 'h-6 w-11 ')
        + (checked ? 'bg-brand-500 ' : 'bg-gray-200 dark:bg-gray-700 ')
        + (disabled ? 'cursor-not-allowed opacity-50' : '')"
    >
      <span
        class="inline-block transform rounded-full bg-white shadow-theme-xs transition"
        [class]="(size === 'sm' ? 'h-4 w-4 ' : 'h-5 w-5 ')
          + (checked
            ? (size === 'sm' ? 'translate-x-4' : 'translate-x-5')
            : 'translate-x-1')"
      ></span>
    </button>
  `,
})
export class SwitchComponent {
  @Input() checked = false;
  @Input() size: 'sm' | 'md' = 'md';
  @Input() disabled = false;
  @Output() checkedChange = new EventEmitter<boolean>();

  toggle() {
    if (this.disabled) return;
    this.checkedChange.emit(!this.checked);
  }
}
