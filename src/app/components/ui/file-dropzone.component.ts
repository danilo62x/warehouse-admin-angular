import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { IconComponent } from './icon-base.component';

/**
 * Drag-and-drop file upload (native HTML5), themed to the template,
 * with an inline list + remove.
 */
@Component({
  selector: 'app-file-dropzone',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-3">
      <label
        class="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition"
        [class]="dragging() ? 'border-brand-500 bg-brand-25 dark:bg-brand-500/10' : 'border-themed hover:border-brand-300'"
        (dragover)="$event.preventDefault(); dragging.set(true)"
        (dragleave)="$event.preventDefault(); dragging.set(false)"
        (drop)="onDrop($event)"
      >
        <input type="file" class="hidden" [accept]="accept()" multiple (change)="onPick($event)" />
        <span class="text-brand-500"><app-icon name="download" [size]="28" [strokeWidth]="1.6" /></span>
        <p class="text-sm font-medium text-heading">
          {{ dragging() ? 'Solte os arquivos aqui' : 'Arraste arquivos ou clique para enviar' }}
        </p>
        <p class="text-xs text-muted">Até {{ maxFiles() }} arquivos</p>
      </label>

      @if (files().length) {
        <ul class="space-y-2">
          @for (file of files(); track file.name + file.size) {
            <li class="surface-card flex items-center justify-between gap-3 rounded-lg border px-3 py-2">
              <div class="flex min-w-0 items-center gap-2">
                <span class="text-muted"><app-icon name="package" [size]="16" /></span>
                <span class="truncate text-sm text-body">{{ file.name }}</span>
                <span class="shrink-0 text-xs text-muted">{{ formatSize(file.size) }}</span>
              </div>
              <button type="button" class="text-muted hover:text-error-500" aria-label="Remover" (click)="remove(file)">
                <app-icon name="x" [size]="16" />
              </button>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class FileDropzoneComponent {
  readonly accept = input<string>('');
  readonly maxFiles = input(5);
  readonly filesChange = output<File[]>();

  protected files = signal<File[]>([]);
  protected dragging = signal(false);

  private add(list: FileList | null) {
    if (!list) return;
    const next = [...this.files(), ...Array.from(list)].slice(0, this.maxFiles());
    this.files.set(next);
    this.filesChange.emit(next);
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.dragging.set(false);
    this.add(e.dataTransfer?.files ?? null);
  }

  onPick(e: Event) {
    this.add((e.target as HTMLInputElement).files);
  }

  remove(file: File) {
    const next = this.files().filter((f) => f !== file);
    this.files.set(next);
    this.filesChange.emit(next);
  }

  formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  }
}
