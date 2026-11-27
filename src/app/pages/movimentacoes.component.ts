import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Movimentacao {
  id: string;
  tipo: string;
  sku: string;
  produto: string;
  qtd: number;
  origem: string;
  destino: string;
  operador: string;
  status: string;
  data: string;
}

const MOVIMENTACOES: Movimentacao[] = [
  { id: '1', tipo: 'Entrada', sku: 'CAB-UC-200', produto: 'Cabo USB-C 2m', qtd: 120, origem: 'Fornecedor Eletrotech', destino: 'A-01-B', operador: 'Carlos Lima', status: 'Concluída', data: '28/06/2026 08:14' },
  { id: '2', tipo: 'Saída', sku: 'PAR-M8-30', produto: 'Parafuso M8x30', qtd: 500, origem: 'B-03-C', destino: 'Expedição', operador: 'Ana Ferreira', status: 'Concluída', data: '28/06/2026 09:42' },
  { id: '3', tipo: 'Transferência', sku: 'EMB-CX-30', produto: 'Caixa Papelão 30x30', qtd: 200, origem: 'C-02-A', destino: 'C-05-D', operador: 'Marcos Oliveira', status: 'Em andamento', data: '28/06/2026 11:05' },
  { id: '4', tipo: 'Entrada', sku: 'QUI-TA-18B', produto: 'Tinta Acrílica Branca 18L', qtd: 48, origem: 'Fornecedor QuimiNorte', destino: 'D-01-A', operador: 'Juliana Santos', status: 'Concluída', data: '27/06/2026 15:30' },
  { id: '5', tipo: 'Saída', sku: 'PAU-FO-222', produto: 'Filtro de Óleo FO-222', qtd: 30, origem: 'E-04-B', destino: 'Expedição', operador: 'Ricardo Nunes', status: 'Cancelada', data: '27/06/2026 17:10' },
  { id: '6', tipo: 'Entrada', sku: 'ELE-FUS-10A', produto: 'Fusível 10A Cerâmico', qtd: 1000, origem: 'Fornecedor Eletrotech', destino: 'A-02-D', operador: 'Carlos Lima', status: 'Concluída', data: '26/06/2026 10:00' },
  { id: '7', tipo: 'Transferência', sku: 'FER-CHV-T10', produto: 'Chave Torx T10', qtd: 50, origem: 'B-01-A', destino: 'B-06-B', operador: 'Ana Ferreira', status: 'Concluída', data: '26/06/2026 13:45' },
  { id: '8', tipo: 'Saída', sku: 'EMB-BL-500', produto: 'Bolha Plástica 500m', qtd: 10, origem: 'C-04-C', destino: 'Expedição', operador: 'Marcos Oliveira', status: 'Concluída', data: '25/06/2026 09:20' },
];

@Component({
  selector: 'app-movimentacoes',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Movimentações</h1>
        <p class="mt-1 text-sm text-muted">Registro de entradas, saídas e transferências do armazém.</p>
      </div>

      <app-card title="Histórico de Movimentações" subtitle="Filtre por tipo ou status" icon="move" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Buscar SKU ou produto..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="tipoFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os tipos</option>
            <option value="Entrada">Entrada</option>
            <option value="Saída">Saída</option>
            <option value="Transferência">Transferência</option>
          </select>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Concluída">Concluída</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Cancelada">Cancelada</option>
          </select>
          <button class="ml-auto inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <app-icon name="plus" [size]="15" /> Nova movimentação
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="py-3 pr-4 font-medium">#</th>
                <th class="py-3 pr-4 font-medium">Tipo</th>
                <th class="py-3 pr-4 font-medium">Produto / SKU</th>
                <th class="py-3 pr-4 font-medium">Qtd.</th>
                <th class="py-3 pr-4 font-medium">Origem</th>
                <th class="py-3 pr-4 font-medium">Destino</th>
                <th class="py-3 pr-4 font-medium">Operador</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 font-medium">Data/Hora</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3 pr-4 font-mono text-xs text-muted">#{{ row.id.padStart(5, '0') }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="tipoClass(row.tipo)">{{ row.tipo }}</span>
                  </td>
                  <td class="py-3 pr-4">
                    <p class="font-medium text-heading">{{ row.produto }}</p>
                    <p class="text-xs text-muted font-mono">{{ row.sku }}</p>
                  </td>
                  <td class="py-3 pr-4 font-medium text-heading">{{ row.qtd.toLocaleString('pt-BR') }} un.</td>
                  <td class="py-3 pr-4 text-muted">{{ row.origem }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.destino }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.operador }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted text-xs">{{ row.data }}</td>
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
                  <td colspan="10" class="py-8 text-center text-sm text-muted">Nenhuma movimentação encontrada.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class MovimentacoesPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  tipoFilter = '';
  statusFilter = '';

  filtered = computed(() =>
    MOVIMENTACOES.filter((r) => {
      const term = this.search.toLowerCase();
      if (term && !r.sku.toLowerCase().includes(term) && !r.produto.toLowerCase().includes(term)) return false;
      if (this.tipoFilter && r.tipo !== this.tipoFilter) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    }),
  );

  ngOnInit() {
    this.ui.setPageTitle('Movimentações');
  }

  tipoClass(tipo: string) {
    if (tipo === 'Entrada') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (tipo === 'Saída') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
    return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400';
  }

  statusClass(status: string) {
    if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Em andamento') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
