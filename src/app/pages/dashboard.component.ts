import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { StatsCardComponent } from '@app/components/ui/stats-card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

const MOVIMENTACOES_MES = [
  { label: 'Jan', value: 55, total: '4.210' },
  { label: 'Fev', value: 68, total: '5.320' },
  { label: 'Mar', value: 42, total: '3.180' },
  { label: 'Abr', value: 80, total: '6.450' },
  { label: 'Mai', value: 90, total: '7.220' },
  { label: 'Jun', value: 73, total: '5.870' },
];

const CATEGORIAS = [
  { label: 'Eletrônicos', qtd: '8.450', delta: '+12,3%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Ferragens', qtd: '6.120', delta: '+5,8%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Embalagens', qtd: '4.300', delta: '+2,1%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Químicos', qtd: '2.880', delta: '-0,9%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Peças Auto', qtd: '1.650', delta: '+8,4%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
];

const MOVIMENTACOES_RECENTES = [
  { id: '1', tipo: 'Entrada', produto: 'Cabo USB-C 2m', sku: 'CAB-UC-200', qtd: '+120', origem: 'Fornecedor', destino: 'A-01-B', status: 'Concluída', data: 'Hoje, 08:14' },
  { id: '2', tipo: 'Saída', produto: 'Parafuso M8x30', sku: 'PAR-M8-30', qtd: '-500', origem: 'B-03-C', destino: 'Expedição', status: 'Concluída', data: 'Hoje, 09:42' },
  { id: '3', tipo: 'Transferência', produto: 'Caixa Papelão 30x30', sku: 'EMB-CX-30', qtd: '200', origem: 'C-02-A', destino: 'C-05-D', status: 'Em andamento', data: 'Hoje, 11:05' },
  { id: '4', tipo: 'Entrada', produto: 'Tinta Acrílica Branca 18L', sku: 'QUI-TA-18B', qtd: '+48', origem: 'Fornecedor', destino: 'D-01-A', status: 'Concluída', data: 'Ontem, 15:30' },
  { id: '5', tipo: 'Saída', produto: 'Filtro de Óleo FO-222', sku: 'PAU-FO-222', qtd: '-30', origem: 'E-04-B', destino: 'Expedição', status: 'Cancelada', data: 'Ontem, 17:10' },
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CardComponent, StatsCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
          <p class="mt-1 text-sm text-muted">Visão geral do armazém — últimas 24 horas.</p>
        </div>
        <div class="flex items-center gap-2">
          <select class="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimas 24 horas</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <app-icon name="plus" [size]="16" /> Nova movimentação
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <app-stats-card title="Itens em Estoque" value="48.320" icon="package" accent="brand" trend="up" trendValue="3,2%" />
        <app-stats-card title="Movimentações Hoje" value="234" icon="move" accent="success" trend="up" trendValue="18,5%" />
        <app-stats-card title="Pedidos Pendentes" value="18" icon="clipboard" accent="warning" trend="down" trendValue="4,1%" />
        <app-stats-card title="Fornecedores Ativos" value="47" icon="truck" accent="info" trend="up" trendValue="2,0%" />
      </div>

      <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <app-card title="Movimentações mensais" subtitle="Volume de movimentos por mês" icon="chart" class="xl:col-span-2 block">
          <div class="space-y-4">
            @for (row of movimentacoesMes; track row.label) {
              <div class="flex items-center gap-4">
                <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
                <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div class="bg-brand-500 transition-all" [style.width.%]="row.value"></div>
                </div>
                <span class="w-20 text-right text-sm font-medium text-heading">{{ row.total }} mov.</span>
              </div>
            }
          </div>
        </app-card>

        <app-card title="Estoque por categoria" subtitle="Top 5 categorias" icon="package">
          <ul class="space-y-4">
            @for (cat of categorias; track cat.label) {
              <li class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <span class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold" [class]="cat.bg">
                    {{ cat.label.charAt(0) }}
                  </span>
                  <div>
                    <p class="text-sm font-medium text-heading">{{ cat.label }}</p>
                    <p class="text-xs text-muted">{{ cat.qtd }} unidades</p>
                  </div>
                </div>
                <span class="text-xs font-semibold" [class]="cat.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'">{{ cat.delta }}</span>
              </li>
            }
          </ul>
        </app-card>
      </div>

      <app-card title="Movimentações recentes" subtitle="Últimas operações registradas" icon="move">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="py-3 pr-4 font-medium">Tipo</th>
                <th class="py-3 pr-4 font-medium">Produto / SKU</th>
                <th class="py-3 pr-4 font-medium">Qtd.</th>
                <th class="py-3 pr-4 font-medium">Origem</th>
                <th class="py-3 pr-4 font-medium">Destino</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 font-medium">Data</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of movimentacoesRecentes; track row.id) {
                <tr class="text-body">
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="tipoClass(row.tipo)">{{ row.tipo }}</span>
                  </td>
                  <td class="py-3 pr-4">
                    <p class="font-medium text-heading">{{ row.produto }}</p>
                    <p class="text-xs text-muted font-mono">{{ row.sku }}</p>
                  </td>
                  <td class="py-3 pr-4 font-medium" [class]="row.qtd.startsWith('-') ? 'text-error-600' : 'text-success-600'">{{ row.qtd }} un.</td>
                  <td class="py-3 pr-4 text-muted">{{ row.origem }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.destino }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class DashboardPageComponent implements OnInit {
  private ui = inject(UiService);

  protected movimentacoesMes = MOVIMENTACOES_MES;
  protected categorias = CATEGORIAS;
  protected movimentacoesRecentes = MOVIMENTACOES_RECENTES;

  ngOnInit() {
    this.ui.setPageTitle('Dashboard');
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
