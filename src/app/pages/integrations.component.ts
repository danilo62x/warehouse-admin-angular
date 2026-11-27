import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormsModule, FormBuilder, Validators } from '@angular/forms';
import type { ApexOptions } from 'apexcharts';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { ApexChartComponent } from '@app/components/ui/apex-chart.component';
import { DataTableComponent, type DataColumn } from '@app/components/ui/data-table.component';
import { RichTextEditorComponent } from '@app/components/ui/rich-text-editor.component';
import { DatePickerComponent } from '@app/components/ui/date-picker.component';
import { FileDropzoneComponent } from '@app/components/ui/file-dropzone.component';

/* ------------------------------------------------------------------ */
/* b) DataTable — mock users                                          */
/* ------------------------------------------------------------------ */

interface UserRow {
  id: number;
  nome: string;
  email: string;
  funcao: string;
  status: 'Ativo' | 'Pendente' | 'Inativo';
  valor: number;
}

const USERS: UserRow[] = [
  { id: 1, nome: 'Marina Costa', email: 'marina@empresa.com', funcao: 'Administradora', status: 'Ativo', valor: 1299.9 },
  { id: 2, nome: 'Lucas Pereira', email: 'lucas@empresa.com', funcao: 'Editor', status: 'Pendente', valor: 349.5 },
  { id: 3, nome: 'Aline Souza', email: 'aline@empresa.com', funcao: 'Visualizador', status: 'Ativo', valor: 89.0 },
  { id: 4, nome: 'Rafael Lima', email: 'rafael@empresa.com', funcao: 'Editor', status: 'Inativo', valor: 0 },
  { id: 5, nome: 'Bianca Rocha', email: 'bianca@empresa.com', funcao: 'Administradora', status: 'Ativo', valor: 2499.0 },
  { id: 6, nome: 'Diego Martins', email: 'diego@empresa.com', funcao: 'Visualizador', status: 'Pendente', valor: 159.9 },
];

function statusBadgeClass(status: UserRow['status']): string {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
}

const currencyFmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

@Component({
  selector: 'app-integrations',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FormsModule,
    CardComponent,
    IconComponent,
    ApexChartComponent,
    DataTableComponent,
    RichTextEditorComponent,
    DatePickerComponent,
    FileDropzoneComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <!-- Page heading -->
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Integrações &amp; Bibliotecas</h1>
          <p class="mt-1 text-sm text-muted">
            Demonstração das bibliotecas integradas ao template — gráficos, tabelas, formulários e mais.
          </p>
        </div>
      </div>

      <!-- a) ApexCharts ------------------------------------------------ -->
      <section class="space-y-4">
        <div class="flex flex-wrap items-center gap-3">
          <h2 class="text-base font-semibold text-heading">Gráficos</h2>
          <span class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
            <app-icon name="zap" [size]="12" /> ApexCharts
          </span>
          <p class="text-sm text-muted">Gráficos interativos e responsivos com tema claro/escuro automático.</p>
        </div>

        <div class="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <app-card title="Receita x Despesas" subtitle="Área · 12 meses" icon="chart" class="block xl:col-span-2">
            <app-apex-chart type="area" [series]="areaSeries" [options]="areaOptions" [height]="320" />
          </app-card>

          <app-card title="Vendas por produto" subtitle="Barras" icon="package" class="block">
            <app-apex-chart type="bar" [series]="barSeries" [options]="barOptions" [height]="300" />
          </app-card>

          <app-card title="Fontes de tráfego" subtitle="Rosca" icon="globe" class="block">
            <app-apex-chart type="donut" [series]="donutSeries" [options]="donutOptions" [height]="300" />
          </app-card>
        </div>
      </section>

      <!-- b) DataTable ------------------------------------------------- -->
      <section class="space-y-4">
        <div class="flex flex-wrap items-center gap-3">
          <h2 class="text-base font-semibold text-heading">Tabela de dados</h2>
          <span class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
            <app-icon name="zap" [size]="12" /> TanStack Table
          </span>
          <p class="text-sm text-muted">Ordenação, busca global e paginação no cliente.</p>
        </div>
        <app-data-table [columns]="userColumns" [data]="users" [pageSize]="5" />
      </section>

      <!-- c) Reactive Forms  /  d) RichTextEditor ---------------------- -->
      <div class="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section class="space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <h2 class="text-base font-semibold text-heading">Formulário validado</h2>
            <span class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <app-icon name="zap" [size]="12" /> Reactive Forms
            </span>
          </div>
          <app-card title="Cadastro" subtitle="Validação inline com Validators" icon="forms" class="block">
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
              <div>
                <label class="mb-2 block text-sm font-medium text-heading">Nome completo</label>
                <input
                  formControlName="nome"
                  placeholder="Seu nome"
                  class="surface-card h-11 w-full rounded-lg border border-themed bg-card-bg px-3 text-sm text-body placeholder-gray-400 outline-none focus:border-brand-300 focus-ring"
                />
                @if (invalid('nome')) {
                  <p class="mt-1.5 text-xs text-error-500">
                    {{ form.get('nome')?.hasError('required') ? 'Informe o nome' : 'Mínimo de 3 caracteres' }}
                  </p>
                }
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium text-heading">E-mail</label>
                <input
                  type="email"
                  formControlName="email"
                  placeholder="voce@empresa.com"
                  class="surface-card h-11 w-full rounded-lg border border-themed bg-card-bg px-3 text-sm text-body placeholder-gray-400 outline-none focus:border-brand-300 focus-ring"
                />
                @if (invalid('email')) {
                  <p class="mt-1.5 text-xs text-error-500">
                    {{ form.get('email')?.hasError('required') ? 'Informe o e-mail' : 'E-mail inválido' }}
                  </p>
                }
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium text-heading">Plano</label>
                <div class="relative">
                  <select
                    formControlName="plano"
                    class="surface-card h-11 w-full appearance-none rounded-lg border border-themed bg-card-bg px-3 pr-10 text-sm text-body outline-none focus:border-brand-300 focus-ring"
                  >
                    <option value="">Selecione…</option>
                    <option value="start">Start</option>
                    <option value="pro">Pro</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                  <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted">
                    <app-icon name="chevron-down" [size]="18" />
                  </span>
                </div>
                @if (invalid('plano')) {
                  <p class="mt-1.5 text-xs text-error-500">Selecione um plano</p>
                }
              </div>

              <div>
                <label class="flex items-center gap-2 text-sm text-body">
                  <input
                    type="checkbox"
                    formControlName="termos"
                    class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  />
                  Aceito os termos de uso
                </label>
                @if (invalid('termos')) {
                  <p class="mt-1.5 text-xs text-error-500">É preciso aceitar os termos</p>
                }
              </div>

              <button
                type="submit"
                class="focus-ring inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600 disabled:opacity-50"
              >
                <app-icon name="check" [size]="16" /> Enviar
              </button>
            </form>
          </app-card>
        </section>

        <!-- d) RichTextEditor -->
        <section class="space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <h2 class="text-base font-semibold text-heading">Editor de texto rico</h2>
            <span class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <app-icon name="zap" [size]="12" /> Quill
            </span>
          </div>
          <app-card title="Conteúdo" subtitle="Negrito, listas, títulos e citações" icon="type" class="block">
            <app-rich-text-editor [(ngModel)]="content" placeholder="Comece a escrever o seu conteúdo aqui…" />
          </app-card>
        </section>
      </div>

      <!-- e) Date picker  /  f) Upload --------------------------------- -->
      <div class="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section class="space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <h2 class="text-base font-semibold text-heading">Seletor de data</h2>
            <span class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <app-icon name="zap" [size]="12" /> flatpickr
            </span>
          </div>
          <app-card title="Datas" subtitle="Apenas data e data + hora" icon="dashboard" class="block">
            <div class="space-y-4">
              <app-date-picker label="Data" placeholder="Selecione a data" (valueChange)="date = $event" />
              <app-date-picker
                label="Data e hora"
                [showTime]="true"
                placeholder="Selecione data e hora"
                (valueChange)="dateTime = $event"
              />
            </div>
          </app-card>
        </section>

        <!-- f) Upload -->
        <section class="space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <h2 class="text-base font-semibold text-heading">Upload de arquivos</h2>
            <span class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <app-icon name="zap" [size]="12" /> Dropzone
            </span>
          </div>
          <app-card title="Enviar arquivos" subtitle="Arraste e solte ou clique" icon="download" class="block">
            <app-file-dropzone [maxFiles]="5" accept="image/*,application/pdf" (filesChange)="files = $event" />
          </app-card>
        </section>
      </div>
    </div>
  `,
})
export class IntegrationsPageComponent {
  private ui = inject(UiService);
  private fb = inject(FormBuilder);

  constructor() {
    this.ui.setPageTitle('Integrações & Bibliotecas');
  }

  /* a) ApexCharts ------------------------------------------------ */
  protected readonly areaSeries: ApexOptions['series'] = [
    { name: 'Receita', data: [31, 40, 28, 51, 42, 62, 58, 70, 65, 82, 78, 95] },
    { name: 'Despesas', data: [22, 28, 25, 33, 30, 38, 36, 44, 41, 50, 47, 55] },
  ];
  protected readonly areaOptions: ApexOptions = {
    chart: { type: 'area' },
    xaxis: { categories: MONTHS },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0 } },
    legend: { show: true, position: 'top' },
  };

  protected readonly barSeries: ApexOptions['series'] = [
    { name: 'Vendas', data: [44, 55, 41, 67, 22, 43, 36, 52] },
  ];
  protected readonly barOptions: ApexOptions = {
    chart: { type: 'bar' },
    plotOptions: { bar: { borderRadius: 4, columnWidth: '55%' } },
    xaxis: { categories: ['Pro', 'Start', 'Storage', 'Ent.', 'Treino', 'API', 'SMS', 'Extra'] },
  };

  protected readonly donutSeries: ApexOptions['series'] = [42, 24, 18, 10, 6];
  protected readonly donutOptions: ApexOptions = {
    chart: { type: 'donut' },
    labels: ['Google', 'Direto', 'Social', 'Email', 'Outros'],
    legend: { show: true, position: 'bottom' },
    plotOptions: { pie: { donut: { size: '65%' } } },
  };

  /* b) DataTable ------------------------------------------------- */
  protected readonly users = USERS;
  protected readonly userColumns: DataColumn<UserRow>[] = [
    {
      key: 'nome',
      header: 'Nome',
      html: (row) => `<span class="font-medium text-heading">${row.nome}</span>`,
    },
    { key: 'email', header: 'E-mail' },
    { key: 'funcao', header: 'Função' },
    {
      key: 'status',
      header: 'Status',
      html: (row) =>
        `<span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadgeClass(
          row.status
        )}">${row.status}</span>`,
    },
    {
      key: 'valor',
      header: 'Valor',
      align: 'right',
      format: (value: number) => currencyFmt.format(value),
    },
  ];

  /* c) Reactive Forms -------------------------------------------- */
  protected readonly form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    plano: ['', [Validators.required]],
    termos: [false, [Validators.requiredTrue]],
  });

  protected invalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.ui.notifySuccess(`Formulário enviado com sucesso para ${this.form.getRawValue().nome}!`);
    this.form.reset({ nome: '', email: '', plano: '', termos: false });
  }

  /* d) RichTextEditor -------------------------------------------- */
  protected content = '';

  /* e) DatePicker ------------------------------------------------ */
  protected date: Date | null = new Date();
  protected dateTime: Date | null = new Date();

  /* f) FileDropzone ---------------------------------------------- */
  protected files: File[] = [];
}
