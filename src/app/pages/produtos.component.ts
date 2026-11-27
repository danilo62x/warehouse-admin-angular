import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Produto {
  id: string;
  sku: string;
  nome: string;
  categoria: string;
  qtd: number;
  localizacao: string;
  status: string;
}

const PRODUTOS: Produto[] = [
  { id: '1', sku: 'CAB-UC-200', nome: 'Cabo USB-C 2m', categoria: 'Eletrônicos', qtd: 342, localizacao: 'A-01-B', status: 'Disponível' },
  { id: '2', sku: 'PAR-M8-30', nome: 'Parafuso M8x30', categoria: 'Ferragens', qtd: 12, localizacao: 'B-03-C', status: 'Crítico' },
  { id: '3', sku: 'EMB-CX-30', nome: 'Caixa Papelão 30x30', categoria: 'Embalagens', qtd: 540, localizacao: 'C-02-A', status: 'Disponível' },
  { id: '4', sku: 'QUI-TA-18B', nome: 'Tinta Acrílica Branca 18L', categoria: 'Químicos', qtd: 0, localizacao: 'D-01-A', status: 'Esgotado' },
  { id: '5', sku: 'PAU-FO-222', nome: 'Filtro de Óleo FO-222', categoria: 'Peças Auto', qtd: 88, localizacao: 'E-04-B', status: 'Disponível' },
  { id: '6', sku: 'ELE-FUS-10A', nome: 'Fusível 10A Cerâmico', categoria: 'Eletrônicos', qtd: 5, localizacao: 'A-02-D', status: 'Crítico' },
  { id: '7', sku: 'FER-CHV-T10', nome: 'Chave Torx T10', categoria: 'Ferragens', qtd: 200, localizacao: 'B-01-A', status: 'Disponível' },
  { id: '8', sku: 'EMB-BL-500', nome: 'Bolha Plástica 500m', categoria: 'Embalagens', qtd: 1, localizacao: 'C-04-C', status: 'Crítico' },
  { id: '9', sku: 'QUI-SOL-GL', nome: 'Solvente Glicerinado 1L', categoria: 'Químicos', qtd: 64, localizacao: 'D-02-B', status: 'Disponível' },
  { id: '10', sku: 'PAU-ARR-12', nome: 'Arremate Borracha 12mm', categoria: 'Peças Auto', qtd: 0, localizacao: 'E-01-A', status: 'Esgotado' },
];

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Produtos</h1>
        <p class="mt-1 text-sm text-muted">Catálogo de SKUs com controle de estoque por endereço.</p>
      </div>

      <app-card title="Catálogo de Produtos" subtitle="Filtre por categoria ou status" icon="package" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Buscar SKU ou nome..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Disponível">Disponível</option>
            <option value="Crítico">Crítico</option>
            <option value="Esgotado">Esgotado</option>
          </select>
          <button class="ml-auto inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <app-icon name="plus" [size]="15" /> Novo produto
          </button>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'produto selecionado' : 'produtos selecionados' }}
            </span>
            <div class="flex gap-2">
              <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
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
                <th class="py-3 pr-4 font-medium">SKU</th>
                <th class="py-3 pr-4 font-medium">Nome</th>
                <th class="py-3 pr-4 font-medium">Categoria</th>
                <th class="py-3 pr-4 font-medium">Qtd. Estoque</th>
                <th class="py-3 pr-4 font-medium">Localização</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3">
                    <input type="checkbox" [checked]="selected().includes(row.id)" (change)="toggleRow(row.id)" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.sku }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">{{ row.nome }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.categoria }}</td>
                  <td class="py-3 pr-4 font-medium" [class]="row.qtd === 0 ? 'text-error-600' : row.qtd <= 10 ? 'text-warning-600' : 'text-heading'">{{ row.qtd.toLocaleString('pt-BR') }} un.</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex items-center gap-1 font-mono text-xs text-muted">
                      <app-icon name="map-pin" [size]="12" /> {{ row.localizacao }}
                    </span>
                  </td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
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
                  <td colspan="8" class="py-8 text-center text-sm text-muted">Nenhum produto encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class ProdutosPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() =>
    PRODUTOS.filter((r) => {
      const term = this.search.toLowerCase();
      if (term && !r.sku.toLowerCase().includes(term) && !r.nome.toLowerCase().includes(term)) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    }),
  );

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Produtos');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Disponível') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Crítico') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
