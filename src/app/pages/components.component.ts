import { ChangeDetectionStrategy, Component, ElementRef, HostListener, OnInit, inject, signal, viewChild } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { ModalComponent } from '@app/components/ui/modal.component';

const PROGRESS = [
  { label: 'Vendas mensais', value: 72, color: 'var(--color-brand-500)' },
  { label: 'Meta de novos clientes', value: 45, color: 'var(--color-success-500)' },
  { label: 'Engajamento', value: 88, color: 'var(--color-warning-500)' },
  { label: 'Devoluções', value: 12, color: 'var(--color-error-500)' },
];

@Component({
  selector: 'app-components',
  standalone: true,
  imports: [CardComponent, IconComponent, ModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Componentes</h1>
        <p class="mt-1 text-sm text-muted">Biblioteca completa de UI: botões, badges, alertas, modais e mais.</p>
      </div>

      <app-card title="Botões" subtitle="Variações de cor, tamanho e estado" icon="grid">
        <div class="flex flex-wrap gap-3">
          <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">Primário</button>
          <button class="surface-card inline-flex h-10 items-center gap-2 rounded-lg border border-themed bg-card-bg px-4 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">Secundário</button>
          <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-success-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-success-600">Sucesso</button>
          <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-warning-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-warning-600">Aviso</button>
          <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-error-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-error-600">Perigo</button>
          <button class="inline-flex h-10 items-center gap-2 rounded-lg text-sm font-medium text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-500/15">Ghost</button>
        </div>
        <div class="mt-5 flex flex-wrap items-center gap-3 border-t border-themed pt-5">
          <button class="inline-flex h-7 items-center rounded-md bg-brand-500 px-2.5 text-xs font-medium text-white">XS</button>
          <button class="inline-flex h-9 items-center rounded-lg bg-brand-500 px-3 text-sm font-medium text-white">SM</button>
          <button class="inline-flex h-10 items-center rounded-lg bg-brand-500 px-4 text-sm font-medium text-white">MD</button>
          <button class="inline-flex h-12 items-center rounded-lg bg-brand-500 px-5 text-base font-medium text-white">LG</button>
          <button class="inline-flex h-14 items-center rounded-lg bg-brand-500 px-6 text-lg font-medium text-white">XL</button>
        </div>
      </app-card>

      <div class="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <app-card title="Badges & Tags" icon="tag">
          <div class="flex flex-wrap gap-2">
            <span class="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">Primário</span>
            <span class="inline-flex rounded-full bg-success-50 px-3 py-1 text-xs font-medium text-success-700 dark:bg-success-500/15 dark:text-success-500">Sucesso</span>
            <span class="inline-flex rounded-full bg-warning-50 px-3 py-1 text-xs font-medium text-warning-700 dark:bg-warning-500/15 dark:text-warning-500">Aviso</span>
            <span class="inline-flex rounded-full bg-error-50 px-3 py-1 text-xs font-medium text-error-600 dark:bg-error-500/15 dark:text-error-500">Perigo</span>
            <span class="inline-flex rounded-full bg-blue-light-50 px-3 py-1 text-xs font-medium text-blue-light-600 dark:bg-blue-light-500/15 dark:text-blue-light-500">Info</span>
            <span class="inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">Neutro</span>
          </div>
        </app-card>
        <app-card title="Avatares" icon="user">
          <div class="flex items-end gap-3">
            <span class="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">XS</span>
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">SM</span>
            <span class="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">MD</span>
            <span class="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-base font-bold text-white">LG</span>
            <span class="flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-white">XL</span>
          </div>
        </app-card>
      </div>

      <app-card title="Barras de progresso" icon="chart">
        <div class="space-y-4">
          @for (p of progress; track p.label) {
            <div>
              <div class="mb-1.5 flex items-center justify-between text-xs">
                <span class="font-medium text-heading">{{ p.label }}</span>
                <span class="text-muted">{{ p.value }}%</span>
              </div>
              <div class="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                <div class="h-full rounded-full transition-all" [style.width.%]="p.value" [style.background]="p.color"></div>
              </div>
            </div>
          }
        </div>
      </app-card>

      <app-card title="Alertas" icon="info">
        <div class="space-y-3">
          <div class="flex items-start gap-3 rounded-lg border border-success-200 bg-success-50 p-4 dark:border-success-500/30 dark:bg-success-500/10">
            <app-icon name="check" [size]="20" class="shrink-0 text-success-600" [strokeWidth]="2.5" />
            <div class="flex-1">
              <p class="text-sm font-medium text-success-800 dark:text-success-300">Operação concluída</p>
              <p class="text-sm text-success-700 dark:text-success-400">As alterações foram salvas com sucesso.</p>
            </div>
          </div>
          <div class="flex items-start gap-3 rounded-lg border border-warning-200 bg-warning-50 p-4 dark:border-warning-500/30 dark:bg-warning-500/10">
            <app-icon name="bell" [size]="20" class="shrink-0 text-warning-600" />
            <div class="flex-1">
              <p class="text-sm font-medium text-warning-800 dark:text-warning-300">Atenção necessária</p>
              <p class="text-sm text-warning-700 dark:text-warning-400">Revise os dados antes de continuar.</p>
            </div>
          </div>
          <div class="flex items-start gap-3 rounded-lg border border-error-200 bg-error-50 p-4 dark:border-error-500/30 dark:bg-error-500/10">
            <app-icon name="x" [size]="20" class="shrink-0 text-error-600" [strokeWidth]="2.5" />
            <div class="flex-1">
              <p class="text-sm font-medium text-error-800 dark:text-error-300">Erro ao processar</p>
              <p class="text-sm text-error-700 dark:text-error-400">Tente novamente em alguns instantes.</p>
            </div>
          </div>
        </div>
      </app-card>

      <app-card title="Modais" subtitle="Diálogos sobrepostos" icon="grid">
        <div class="flex flex-wrap gap-3">
          <button class="inline-flex h-10 items-center rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600" (click)="showModal.set(true)">Abrir modal</button>
          <button class="inline-flex h-10 items-center rounded-lg bg-error-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-error-600" (click)="showDelete.set(true)">Confirmação destrutiva</button>
        </div>
      </app-card>

      <app-card title="Toasts" icon="bell">
        <div class="flex flex-wrap gap-3">
          <button class="rounded-lg bg-success-500 px-4 py-2 text-sm font-medium text-white hover:bg-success-600" (click)="ui.notifySuccess('Tudo certo!')">Sucesso</button>
          <button class="rounded-lg bg-error-500 px-4 py-2 text-sm font-medium text-white hover:bg-error-600" (click)="ui.notifyError('Algo deu errado.')">Erro</button>
          <button class="rounded-lg bg-warning-500 px-4 py-2 text-sm font-medium text-white hover:bg-warning-600" (click)="ui.notifyWarning('Verifique os dados.')">Aviso</button>
          <button class="rounded-lg bg-blue-light-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-light-600" (click)="ui.notify('Informação.', 'info')">Info</button>
        </div>
      </app-card>

      <app-modal [open]="showModal()" (openChange)="showModal.set($event)" title="Editar perfil" subtitle="Atualize suas informações">
        <p class="text-sm text-body">Modal de exemplo com botão de fechar, ESC e clique no backdrop.</p>
      </app-modal>

      <app-modal [open]="showDelete()" (openChange)="showDelete.set($event)" title="Excluir item" subtitle="Esta ação não pode ser desfeita" size="sm">
        <p class="text-sm text-body">Você está prestes a remover este item permanentemente.</p>
      </app-modal>
    </div>
  `,
})
export class ComponentsPageComponent implements OnInit {
  protected ui = inject(UiService);
  protected progress = PROGRESS;
  protected showModal = signal(false);
  protected showDelete = signal(false);

  ngOnInit() {
    this.ui.setPageTitle('Componentes');
  }
}
