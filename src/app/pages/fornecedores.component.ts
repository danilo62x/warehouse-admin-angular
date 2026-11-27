import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Fornecedor {
  id: string;
  razaoSocial: string;
  cnpj: string;
  contato: string;
  email: string;
  telefone: string;
  categoria: string;
  ultimoPedido: string;
  status: string;
}

const FORNECEDORES: Fornecedor[] = [
  { id: '1', razaoSocial: 'Eletrotech Distribuidora Ltda.', cnpj: '12.345.678/0001-90', contato: 'Roberto Farias', email: 'comercial@eletrotech.com.br', telefone: '(11) 3344-5566', categoria: 'Eletrônicos', ultimoPedido: '20/06/2026', status: 'Ativo' },
  { id: '2', razaoSocial: 'AçoFer Indústria S.A.', cnpj: '98.765.432/0001-11', contato: 'Patrícia Moura', email: 'vendas@acofer.com.br', telefone: '(41) 3222-7788', categoria: 'Ferragens', ultimoPedido: '15/06/2026', status: 'Ativo' },
  { id: '3', razaoSocial: 'EmbalaMax Embalagens Eireli', cnpj: '34.567.890/0001-55', contato: 'Fernando Gomes', email: 'fernandogomes@embalamax.com', telefone: '(21) 2233-4411', categoria: 'Embalagens', ultimoPedido: '22/06/2026', status: 'Ativo' },
  { id: '4', razaoSocial: 'QuimiNorte Produtos Químicos', cnpj: '55.123.456/0001-77', contato: 'Simone Rezende', email: 's.rezende@quinorte.com.br', telefone: '(85) 3411-2299', categoria: 'Químicos', ultimoPedido: '10/05/2026', status: 'Inativo' },
  { id: '5', razaoSocial: 'AutoPeças Brasil Distribuidora', cnpj: '74.321.987/0001-33', contato: 'Diego Carvalho', email: 'diego@autopecasbrasil.com.br', telefone: '(31) 3766-8855', categoria: 'Peças Auto', ultimoPedido: '10/06/2026', status: 'Bloqueado' },
  { id: '6', razaoSocial: 'LogiSupply Insumos e Materiais', cnpj: '62.889.003/0001-44', contato: 'Vanessa Albuquerque', email: 'vanessa@logisupply.com.br', telefone: '(51) 3512-6677', categoria: 'Ferragens', ultimoPedido: '24/06/2026', status: 'Ativo' },
  { id: '7', razaoSocial: 'MedPack Embalagens Hospitalares', cnpj: '17.654.321/0001-08', contato: 'Eduardo Pires', email: 'epires@medpack.com.br', telefone: '(19) 3266-0099', categoria: 'Embalagens', ultimoPedido: '01/06/2026', status: 'Ativo' },
];

@Component({
  selector: 'app-fornecedores',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Fornecedores</h1>
        <p class="mt-1 text-sm text-muted">Cadastro e gestão de fornecedores do armazém.</p>
      </div>

      <app-card title="Cadastro de Fornecedores" subtitle="Pesquise por razão social ou filtre por status" icon="truck" [hasHeaderSlot]="true">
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
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
            <option value="Bloqueado">Bloqueado</option>
          </select>
          <button class="ml-auto inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <app-icon name="plus" [size]="15" /> Novo fornecedor
          </button>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'fornecedor selecionado' : 'fornecedores selecionados' }}
            </span>
            <div class="flex gap-2">
              <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Bloquear</button>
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
                <th class="py-3 pr-4 font-medium">Razão Social</th>
                <th class="py-3 pr-4 font-medium">CNPJ</th>
                <th class="py-3 pr-4 font-medium">Contato</th>
                <th class="py-3 pr-4 font-medium">E-mail</th>
                <th class="py-3 pr-4 font-medium">Telefone</th>
                <th class="py-3 pr-4 font-medium">Categoria</th>
                <th class="py-3 pr-4 font-medium">Último Pedido</th>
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
                  <td class="py-3 pr-4 font-medium text-heading">{{ row.razaoSocial }}</td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.cnpj }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.contato }}</td>
                  <td class="py-3 pr-4 text-muted">
                    <a [href]="'mailto:' + row.email" class="hover:text-brand-500 hover:underline">{{ row.email }}</a>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.telefone }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.categoria }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.ultimoPedido }}</td>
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
                  <td colspan="10" class="py-8 text-center text-sm text-muted">Nenhum fornecedor encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class FornecedoresPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() =>
    FORNECEDORES.filter((r) => {
      const term = this.search.toLowerCase();
      if (term && !r.razaoSocial.toLowerCase().includes(term) && !r.cnpj.includes(term)) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    }),
  );

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Fornecedores');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Inativo') return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
