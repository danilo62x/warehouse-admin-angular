import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Endereco {
  id: string;
  codigo: string;
  corredor: string;
  modulo: string;
  nivel: string;
  tipo: string;
  produto: string;
  capacidade: string;
  ocupacao: number;
  status: string;
}

const ENDERECOS: Endereco[] = [
  { id: '1', codigo: 'A-01-A', corredor: 'A', modulo: '01', nivel: 'A', tipo: 'Picking', produto: 'Cabo USB-C 2m', capacidade: '500 un.', ocupacao: 68, status: 'Ocupado' },
  { id: '2', codigo: 'A-01-B', corredor: 'A', modulo: '01', nivel: 'B', tipo: 'Picking', produto: 'Cabo USB-C 2m', capacidade: '500 un.', ocupacao: 100, status: 'Ocupado' },
  { id: '3', codigo: 'A-02-A', corredor: 'A', modulo: '02', nivel: 'A', tipo: 'Bulk', produto: '—', capacidade: '2.000 un.', ocupacao: 0, status: 'Disponível' },
  { id: '4', codigo: 'B-01-A', corredor: 'B', modulo: '01', nivel: 'A', tipo: 'Picking', produto: 'Chave Torx T10', capacidade: '300 un.', ocupacao: 67, status: 'Ocupado' },
  { id: '5', codigo: 'B-03-C', corredor: 'B', modulo: '03', nivel: 'C', tipo: 'Picking', produto: 'Parafuso M8x30', capacidade: '1.000 un.', ocupacao: 1, status: 'Ocupado' },
  { id: '6', codigo: 'C-02-A', corredor: 'C', modulo: '02', nivel: 'A', tipo: 'Bulk', produto: 'Caixa Papelão 30x30', capacidade: '800 un.', ocupacao: 68, status: 'Ocupado' },
  { id: '7', codigo: 'C-04-C', corredor: 'C', modulo: '04', nivel: 'C', tipo: 'Picking', produto: 'Bolha Plástica 500m', capacidade: '50 un.', ocupacao: 2, status: 'Ocupado' },
  { id: '8', codigo: 'D-01-A', corredor: 'D', modulo: '01', nivel: 'A', tipo: 'Especial', produto: 'Tinta Acrílica Branca 18L', capacidade: '100 un.', ocupacao: 48, status: 'Ocupado' },
  { id: '9', codigo: 'D-03-B', corredor: 'D', modulo: '03', nivel: 'B', tipo: 'Especial', produto: '—', capacidade: '100 un.', ocupacao: 0, status: 'Bloqueado' },
  { id: '10', codigo: 'E-04-B', corredor: 'E', modulo: '04', nivel: 'B', tipo: 'Picking', produto: 'Filtro de Óleo FO-222', capacidade: '200 un.', ocupacao: 44, status: 'Ocupado' },
];

@Component({
  selector: 'app-enderecos',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Endereços</h1>
        <p class="mt-1 text-sm text-muted">Mapa de posições do armazém: corredores, módulos e níveis.</p>
      </div>

      <app-card title="Posições do Armazém" subtitle="Filtre por corredor, tipo ou status" icon="map-pin" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Buscar endereço..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="tipoFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os tipos</option>
            <option value="Picking">Picking</option>
            <option value="Bulk">Bulk</option>
            <option value="Especial">Especial</option>
          </select>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Disponível">Disponível</option>
            <option value="Ocupado">Ocupado</option>
            <option value="Bloqueado">Bloqueado</option>
          </select>
          <button class="ml-auto inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <app-icon name="plus" [size]="15" /> Novo endereço
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="py-3 pr-4 font-medium">Código</th>
                <th class="py-3 pr-4 font-medium">Corredor</th>
                <th class="py-3 pr-4 font-medium">Módulo</th>
                <th class="py-3 pr-4 font-medium">Nível</th>
                <th class="py-3 pr-4 font-medium">Tipo</th>
                <th class="py-3 pr-4 font-medium">Produto alocado</th>
                <th class="py-3 pr-4 font-medium">Capacidade</th>
                <th class="py-3 pr-4 font-medium">Ocupação</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3 pr-4 font-mono font-semibold text-heading">{{ row.codigo }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.corredor }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.modulo }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.nivel }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="tipoClass(row.tipo)">{{ row.tipo }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.produto }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.capacidade }}</td>
                  <td class="py-3 pr-4">
                    <div class="flex items-center gap-2">
                      <div class="h-2 w-24 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                        <div
                          class="h-full rounded-full transition-all"
                          [class]="row.ocupacao >= 90 ? 'bg-error-500' : row.ocupacao >= 60 ? 'bg-warning-500' : 'bg-success-500'"
                          [style.width.%]="row.ocupacao"
                        ></div>
                      </div>
                      <span class="text-xs text-muted">{{ row.ocupacao }}%</span>
                    </div>
                  </td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4">
                    <div class="flex items-center justify-end gap-1">
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="eye" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="edit" [size]="16" /></button>
                    </div>
                  </td>
                </tr>
              }
              @if (filtered().length === 0) {
                <tr>
                  <td colspan="10" class="py-8 text-center text-sm text-muted">Nenhum endereço encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class EnderecosPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  tipoFilter = '';
  statusFilter = '';

  filtered = computed(() =>
    ENDERECOS.filter((r) => {
      const term = this.search.toLowerCase();
      if (term && !r.codigo.toLowerCase().includes(term)) return false;
      if (this.tipoFilter && r.tipo !== this.tipoFilter) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    }),
  );

  ngOnInit() {
    this.ui.setPageTitle('Endereços');
  }

  tipoClass(tipo: string) {
    if (tipo === 'Picking') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400';
    if (tipo === 'Bulk') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
  }

  statusClass(status: string) {
    if (status === 'Disponível') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Ocupado') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
