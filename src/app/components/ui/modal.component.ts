import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open) {
      <div
        class="fixed inset-0 z-[80] flex items-center justify-center bg-gray-900/60 p-4 backdrop-blur-sm"
        (click)="onBackdrop($event)"
      >
        <div
          class="surface-card relative w-full overflow-hidden rounded-2xl border shadow-theme-xl"
          [class]="sizeClass"
        >
          @if (title || closable) {
            <header class="flex items-center justify-between border-b border-themed px-5 py-4">
              <div>
                @if (title) { <h3 class="text-base font-semibold text-heading">{{ title }}</h3> }
                @if (subtitle) { <p class="mt-0.5 text-xs text-muted">{{ subtitle }}</p> }
              </div>
              @if (closable) {
                <button type="button" (click)="close()" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" aria-label="Fechar">
                  <app-icon name="x" [size]="20" />
                </button>
              }
            </header>
          }
          <div class="px-5 py-5">
            <ng-content />
          </div>
          <ng-content select="[modal-footer]" />
        </div>
      </div>
    }
  `,
})
export class ModalComponent {
  @Input() open = false;
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() closable = true;
  @Output() openChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();

  get sizeClass() {
    const map = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-2xl', xl: 'max-w-4xl' };
    return map[this.size];
  }

  close() {
    this.openChange.emit(false);
    this.closed.emit();
  }

  onBackdrop(e: MouseEvent) {
    if (e.target === e.currentTarget) this.close();
  }

  @HostListener('document:keydown.escape')
  onEsc() {
    if (this.open) this.close();
  }
}
