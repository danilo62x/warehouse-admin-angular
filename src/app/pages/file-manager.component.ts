import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { ModalComponent } from '@app/components/ui/modal.component';
import { FileDropzoneComponent } from '@app/components/ui/file-dropzone.component';

interface FolderItem {
  id: string;
  name: string;
  items: number;
  modified: string;
}

type FileKind = 'document' | 'image' | 'archive' | 'sheet';

interface FileItem {
  id: string;
  name: string;
  kind: FileKind;
  size: string;
  modified: string;
}

interface MenuAction {
  label: string;
  icon: string;
  danger?: boolean;
}

const FOLDERS: FolderItem[] = [
  { id: 'f1', name: 'Documentos', items: 24, modified: '24/05/2026' },
  { id: 'f2', name: 'Imagens', items: 132, modified: '22/05/2026' },
  { id: 'f3', name: 'Projetos', items: 9, modified: '20/05/2026' },
  { id: 'f4', name: 'Backups', items: 5, modified: '12/05/2026' },
];

const FILES: FileItem[] = [
  { id: 'a1', name: 'Proposta-comercial.pdf', kind: 'document', size: '2,4 MB', modified: 'Hoje, 09:42' },
  { id: 'a2', name: 'Relatorio-maio.xlsx', kind: 'sheet', size: '845 KB', modified: 'Ontem, 18:11' },
  { id: 'a3', name: 'Banner-home.png', kind: 'image', size: '1,1 MB', modified: 'Ontem, 14:25' },
  { id: 'a4', name: 'Apresentacao.pdf', kind: 'document', size: '5,8 MB', modified: '23/05/2026' },
  { id: 'a5', name: 'Logo-vetor.svg', kind: 'image', size: '64 KB', modified: '22/05/2026' },
  { id: 'a6', name: 'Codigo-fonte.zip', kind: 'archive', size: '18,2 MB', modified: '20/05/2026' },
];

const KIND_STYLE: Record<FileKind, { icon: string; cls: string }> = {
  document: { icon: 'forms', cls: 'bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400' },
  image: { icon: 'eye', cls: 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500' },
  archive: { icon: 'package', cls: 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-500' },
  sheet: { icon: 'tables', cls: 'bg-blue-light-50 text-blue-light-600 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
};

const MENU_ACTIONS: MenuAction[] = [
  { label: 'Abrir', icon: 'eye' },
  { label: 'Renomear', icon: 'edit' },
  { label: 'Baixar', icon: 'download' },
  { label: 'Excluir', icon: 'trash', danger: true },
];

@Component({
  selector: 'app-file-manager',
  standalone: true,
  imports: [NgTemplateOutlet, IconComponent, ModalComponent, FileDropzoneComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <!-- Toolbar -->
      <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex items-center gap-1.5 text-sm">
          <button class="font-medium text-body hover:text-brand-500">Início</button>
          <app-icon name="chevron-right" [size]="14" class="text-muted" />
          <span class="font-semibold text-heading">Meus arquivos</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="inline-flex rounded-lg border border-themed p-0.5">
            <button
              (click)="view.set('grid')"
              class="flex h-8 w-8 items-center justify-center rounded-md"
              [class]="view() === 'grid' ? 'bg-brand-500 text-white' : 'text-muted hover:bg-gray-50 dark:hover:bg-gray-800'"
              aria-label="Visualização em grade"
            >
              <app-icon name="grid" [size]="16" />
            </button>
            <button
              (click)="view.set('list')"
              class="flex h-8 w-8 items-center justify-center rounded-md"
              [class]="view() === 'list' ? 'bg-brand-500 text-white' : 'text-muted hover:bg-gray-50 dark:hover:bg-gray-800'"
              aria-label="Visualização em lista"
            >
              <app-icon name="tables" [size]="16" />
            </button>
          </div>
          <button
            (click)="uploadOpen.set(true)"
            class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600"
          >
            <app-icon name="plus" [size]="16" /> Enviar arquivo
          </button>
        </div>
      </div>

      <!-- Storage usage -->
      <div class="surface-card rounded-2xl border p-5 shadow-theme-sm md:p-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <app-icon name="package" [size]="20" />
            </span>
            <div>
              <p class="text-sm font-semibold text-heading">Armazenamento</p>
              <p class="text-xs text-muted">{{ usedGb }} GB de {{ totalGb }} GB utilizados</p>
            </div>
          </div>
          <span class="text-sm font-semibold text-heading">{{ usedPct }}%</span>
        </div>
        <div class="mt-4 h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
          <div
            class="h-full rounded-full transition-all"
            [class]="usedPct > 80 ? 'bg-error-500' : 'bg-brand-500'"
            [style.width.%]="usedPct"
          ></div>
        </div>
      </div>

      <!-- Folders -->
      <div>
        <h2 class="mb-3 text-sm font-semibold text-heading">Pastas</h2>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          @for (f of folders; track f.id) {
            <div class="surface-card group relative flex items-center gap-3 rounded-2xl border p-4 shadow-theme-sm transition hover:border-brand-300">
              <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-500">
                <app-icon name="grid" [size]="22" />
              </span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-medium text-heading">{{ f.name }}</p>
                <p class="text-xs text-muted">{{ f.items }} itens · {{ f.modified }}</p>
              </div>
              <div class="relative">
                <button
                  (click)="toggleMenu(f.id)"
                  class="rounded-md p-1.5 text-muted hover:bg-gray-100 dark:hover:bg-gray-800"
                  aria-label="Opções"
                >
                  <app-icon name="dots-vertical" [size]="16" />
                </button>
                @if (openMenu() === f.id) {
                  <ng-container [ngTemplateOutlet]="itemMenu" />
                }
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Files -->
      <div>
        <h2 class="mb-3 text-sm font-semibold text-heading">Arquivos</h2>
        @if (view() === 'grid') {
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            @for (file of files; track file.id) {
              <div class="surface-card relative flex flex-col gap-3 rounded-2xl border p-4 shadow-theme-sm transition hover:border-brand-300">
                <div class="flex items-start justify-between">
                  <span class="flex h-11 w-11 items-center justify-center rounded-xl" [class]="kindStyle[file.kind].cls">
                    <app-icon [name]="kindStyle[file.kind].icon" [size]="22" />
                  </span>
                  <div class="relative">
                    <button
                      (click)="toggleMenu(file.id)"
                      class="rounded-md p-1.5 text-muted hover:bg-gray-100 dark:hover:bg-gray-800"
                      aria-label="Opções"
                    >
                      <app-icon name="dots-vertical" [size]="16" />
                    </button>
                    @if (openMenu() === file.id) {
                      <ng-container [ngTemplateOutlet]="itemMenu" />
                    }
                  </div>
                </div>
                <div class="min-w-0">
                  <p class="truncate text-sm font-medium text-heading">{{ file.name }}</p>
                  <p class="mt-0.5 text-xs text-muted">{{ file.size }} · {{ file.modified }}</p>
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="surface-card overflow-hidden rounded-2xl border shadow-theme-sm">
            <table class="w-full text-left text-sm">
              <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th class="px-5 py-3 font-medium">Nome</th>
                  <th class="px-5 py-3 font-medium">Tamanho</th>
                  <th class="px-5 py-3 font-medium">Modificado</th>
                  <th class="px-5 py-3 text-right font-medium">Ações</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-themed">
                @for (file of files; track file.id) {
                  <tr class="text-body">
                    <td class="px-5 py-3">
                      <div class="flex items-center gap-3">
                        <span class="flex h-9 w-9 items-center justify-center rounded-lg" [class]="kindStyle[file.kind].cls">
                          <app-icon [name]="kindStyle[file.kind].icon" [size]="18" />
                        </span>
                        <span class="font-medium text-heading">{{ file.name }}</span>
                      </div>
                    </td>
                    <td class="px-5 py-3 text-muted">{{ file.size }}</td>
                    <td class="px-5 py-3 text-muted">{{ file.modified }}</td>
                    <td class="px-5 py-3">
                      <div class="relative flex justify-end">
                        <button
                          (click)="toggleMenu(file.id)"
                          class="rounded-md p-1.5 text-muted hover:bg-gray-100 dark:hover:bg-gray-800"
                          aria-label="Opções"
                        >
                          <app-icon name="dots-vertical" [size]="16" />
                        </button>
                        @if (openMenu() === file.id) {
                          <ng-container [ngTemplateOutlet]="itemMenu" />
                        }
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>

      <app-modal
        [open]="uploadOpen()"
        (closed)="uploadOpen.set(false)"
        title="Enviar arquivos"
        subtitle="Arraste e solte ou selecione do seu dispositivo"
        size="lg"
      >
        <app-file-dropzone [maxFiles]="8" (filesChange)="onFiles()" />
        <div modal-footer class="flex justify-end gap-2 border-t border-themed px-5 py-4">
          <button
            (click)="uploadOpen.set(false)"
            class="h-10 rounded-lg border border-themed px-4 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            Cancelar
          </button>
          <button
            (click)="finishUpload()"
            class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-600"
          >
            <app-icon name="download" [size]="16" /> Concluir
          </button>
        </div>
      </app-modal>
    </div>

    <!-- Item menu (shared) -->
    <ng-template #itemMenu>
      <div class="fixed inset-0 z-10" (click)="openMenu.set(null)"></div>
      <div class="surface-card absolute right-0 top-full z-20 mt-1 w-40 overflow-hidden rounded-lg border py-1 shadow-theme-lg">
        @for (a of menuActions; track a.label) {
          <button
            (click)="runAction(a.label)"
            class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
            [class]="a.danger ? 'text-error-600 dark:text-error-500' : 'text-body'"
          >
            <app-icon [name]="a.icon" [size]="15" /> {{ a.label }}
          </button>
        }
      </div>
    </ng-template>
  `,
})
export class FileManagerPageComponent {
  private ui = inject(UiService);

  protected folders = FOLDERS;
  protected files = FILES;
  protected kindStyle = KIND_STYLE;
  protected menuActions = MENU_ACTIONS;

  protected view = signal<'grid' | 'list'>('grid');
  protected uploadOpen = signal(false);
  protected openMenu = signal<string | null>(null);

  protected usedGb = 64.5;
  protected totalGb = 100;
  protected usedPct = Math.round((this.usedGb / this.totalGb) * 100);

  constructor() {
    this.ui.setPageTitle('Arquivos');
  }

  toggleMenu(id: string) {
    this.openMenu.update((cur) => (cur === id ? null : id));
  }

  runAction(label: string) {
    this.openMenu.set(null);
    this.ui.notifySuccess(`${label} executado`);
  }

  onFiles() {}

  finishUpload() {
    this.uploadOpen.set(false);
    this.ui.notifySuccess('Arquivos enviados com sucesso');
  }
}
