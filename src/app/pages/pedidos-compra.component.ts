import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface PedidoCompra {
  id: string;
  fornecedor: string;
  qtdItens: number;
  valorTotal: string;
  status: string;
  dataPedido: string;
  previsaoEntrega: string;
  responsavel: string;
}

const PEDIDOS: PedidoCompra[] = [
  { id: '1', fornecedor: 'Eletrotech Distribuidora', qtdItens: 5, valorTotal: '12.480,00', status: 'Em trânsito', dataPedido: '20/06/2026', previsaoEntrega: '30/06/2026', responsavel: 'Juliana Santos' },
  { id: '2', fornecedor: 'AçoFer Industria', qtdItens: 12, valorTotal: '8.920,50', status: 'Recebido', dataPedido: '15/06/2026', previsaoEntrega: '25/06/2026', responsavel: 'Carlos Lima' },
  { id: '3', fornecedor: 'EmbalaMax', qtdItens: 3, valorTotal: '3.150,00', status: 'Enviado', dataPedido: '22/06/2026', previsaoEntrega: '02/07/2026', responsavel: 'Ana Ferreira' },
  { id: '4', fornecedor: 'QuimiNorte', qtdItens: 8, valorTotal: '21.600,00', status: 'Rascunho', dataPedido: '27/06/2026', previsaoEntrega: '—', responsavel: 'Marcos Oliveira' },
  { id: '5', fornecedor: 'AutoPeças Brasil', qtdItens: 20, valorTotal: '45.300,00', status: 'Cancelado', dataPedido: '10/06/2026', previsaoEntrega: '—', responsavel: 'Ricardo Nunes' },
  { id: '6', fornecedor: 'Eletrotech Distribuidora', qtdItens: 7, valorTotal: '9.870,00', status: 'Recebido', dataPedido: '05/06/2026', previsaoEntrega: '18/06/2026', responsavel: 'Juliana Santos' },
  { id: '7', fornecedor: 'AçoFer Industria', qtdItens: 4, valorTotal: '2.340,00', status: 'Em trânsito', dataPedido: '24/06/2026', previsaoEntrega: '04/07/2026', responsavel: 'Carlos Lima' },
];

@Component({
  selector: 'app-pedidos-compra',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Pedidos de Compra</h1>
        <p class="mt-1 text-sm text-muted">Controle de ordens de compra e relacionamento com fornecedores.</p>
      </div>

      <app-card title="Ordens de Compra" subtitle="Filtre por fornecedor ou status" icon="clipboard" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Buscar fornecedor..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Rascunho">Rascunho</option>
            <option value="Enviado">Enviado</option>
            <option value="Em trânsito">Em trânsito</option>
            <option value="Recebido">Recebido</option>
            <option value="Cancelado">Cancelado</option>
          </select>
          <button class="ml-auto inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <app-icon name="plus" [size]="15" /> Novo pedido
          </button>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'pedido selecionado' : 'pedidos selecionados' }}
            </span>
            <div class="flex gap-2">
              <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Cancelar</button>
            </div>
          </div>
        }

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="w-12 py-3">
                  <input type="checkbox" [checked]="allSelected()" (change)="toggleAll()" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th class="py-3 pr-4 font-medium">Nº Pedido</th>
                <th class="py-3 pr-4 font-medium">Fornecedor</th>
                <th class="py-3 pr-4 font-medium">Itens</th>
                <th class="py-3 pr-4 font-medium">Valor Total</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 font-medium">Data Pedido</th>
                <th class="py-3 pr-4 font-medium">Prev. Entrega</th>
                <th class="py-3 pr-4 font-medium">Responsável</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3">
                    <input type="checkbox" [checked]="selected().includes(row.id)" (change)="toggleRow(row.id)" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">PC-{{ row.id.padStart(5, '0') }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">{{ row.fornecedor }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.qtdItens }} SKUs</td>
                  <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.valorTotal }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.dataPedido }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.previsaoEntrega }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.responsavel }}</td>
                  <td class="py-3 pr-4">
                    <div class="flex items-center justify-end gap-1">
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="eye" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><app-icon name="edit" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15"><app-icon name="trash" [size]="16" /></button>
                    </div>
                  </td>
                </tr>
              }
              @if (filtered().length === 0) {
                <tr>
                  <td colspan="10" class="py-8 text-center text-sm text-muted">Nenhum pedido encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class PedidosCompraPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() =>
    PEDIDOS.filter((r) => {
      const term = this.search.toLowerCase();
      if (term && !r.fornecedor.toLowerCase().includes(term)) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    }),
  );

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Pedidos de Compra');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Recebido') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Em trânsito') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400';
    if (status === 'Enviado') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500';
    if (status === 'Rascunho') return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
