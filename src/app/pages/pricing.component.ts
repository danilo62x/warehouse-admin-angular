import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

const PLANS = [
  {
    key: 'start',
    name: 'Start',
    desc: 'Ideal para começar com o pé direito',
    icon: 'zap',
    color: '#0ba5ec',
    priceMonthly: 49,
    priceAnnual: 39,
    cta: 'Começar grátis',
    featured: false,
    features: [
      { text: 'Até 3 usuários', included: true },
      { text: '5 GB de armazenamento', included: true },
      { text: 'Suporte por email', included: true },
      { text: 'API access', included: false },
    ],
  },
  {
    key: 'pro',
    name: 'Pro',
    desc: 'Para times em crescimento',
    icon: 'rocket',
    color: '#465fff',
    priceMonthly: 129,
    priceAnnual: 103,
    cta: 'Assinar Pro',
    featured: true,
    features: [
      { text: 'Até 15 usuários', included: true },
      { text: '100 GB de armazenamento', included: true },
      { text: 'Suporte prioritário 24/5', included: true },
      { text: 'API access completo', included: true },
    ],
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    desc: 'Para grandes organizações',
    icon: 'shield',
    color: '#7c3aed',
    priceMonthly: 399,
    priceAnnual: 319,
    cta: 'Falar com vendas',
    featured: false,
    features: [
      { text: 'Usuários ilimitados', included: true },
      { text: 'Armazenamento ilimitado', included: true },
      { text: 'Suporte dedicado 24/7', included: true },
      { text: 'SLA 99,99%', included: true },
    ],
  },
];

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-8">
      <div class="text-center">
        <h1 class="text-title-md font-bold text-heading">Planos & Preços</h1>
        <p class="mx-auto mt-3 max-w-2xl text-sm text-muted md:text-base">
          Escolha o plano ideal para sua empresa. Sem taxas ocultas. Cancele quando quiser.
        </p>
        <div class="surface-card mt-6 inline-flex items-center gap-3 rounded-full border border-themed bg-card-bg p-1.5">
          <button type="button" class="rounded-full px-4 py-1.5 text-sm font-medium transition" [class]="!annual() ? 'bg-brand-500 text-white shadow-theme-xs' : 'text-body'" (click)="annual.set(false)">Mensal</button>
          <button type="button" class="flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition" [class]="annual() ? 'bg-brand-500 text-white shadow-theme-xs' : 'text-body'" (click)="annual.set(true)">
            Anual
            <span class="rounded-full bg-success-100 px-1.5 text-[10px] font-bold text-success-700 dark:bg-success-500/20 dark:text-success-400">-20%</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        @for (plan of plans; track plan.key) {
          <div class="surface-card relative flex flex-col rounded-2xl border p-6 transition" [class]="plan.featured ? 'border-brand-500 shadow-theme-lg ring-1 ring-brand-500/30' : 'border-themed shadow-theme-sm'">
            @if (plan.featured) {
              <div class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Mais popular</div>
            }
            <div class="flex h-12 w-12 items-center justify-center rounded-xl" [style.background]="plan.color + '22'" [style.color]="plan.color">
              <app-icon [name]="plan.icon" [size]="22" />
            </div>
            <h3 class="mt-4 text-xl font-bold text-heading">{{ plan.name }}</h3>
            <p class="mt-1 text-sm text-muted">{{ plan.desc }}</p>
            <div class="mt-5 flex items-baseline gap-1">
              <span class="text-sm text-muted">R$</span>
              <span class="text-4xl font-bold text-heading">{{ annual() ? plan.priceAnnual : plan.priceMonthly }}</span>
              <span class="text-sm text-muted">/mês</span>
            </div>
            <p class="mt-1 text-xs text-muted">{{ annual() ? 'Cobrado anualmente' : 'Pagamento mensal' }}</p>
            <button type="button" class="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg text-sm font-medium transition" [class]="plan.featured ? 'bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600' : 'border border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'" (click)="ui.notifySuccess('Plano ' + plan.name + ' selecionado!')">
              {{ plan.cta }}
            </button>
            <ul class="mt-6 space-y-3 border-t border-themed pt-5">
              @for (feat of plan.features; track feat.text) {
                <li class="flex items-start gap-3 text-sm">
                  <app-icon [name]="feat.included ? 'check' : 'x'" [size]="16" [strokeWidth]="2.5" [class]="feat.included ? 'shrink-0 text-success-500' : 'shrink-0 text-gray-300'" />
                  <span [class]="feat.included ? 'text-body' : 'text-muted line-through'">{{ feat.text }}</span>
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </div>
  `,
})
export class PricingPageComponent implements OnInit {
  protected ui = inject(UiService);
  protected plans = PLANS;
  protected annual = signal(false);

  ngOnInit() {
    this.ui.setPageTitle('Planos & Preços');
  }
}
