import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

@Component({
  selector: 'app-coming-soon',
  standalone: true,
  imports: [FormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-100 px-4 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900">
      <div class="absolute inset-0 -z-10 overflow-hidden">
        <div class="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10"></div>
        <div class="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-warning-100/60 blur-3xl dark:bg-brand-700/10"></div>
      </div>

      <div class="w-full max-w-xl text-center">
        <span class="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-theme-md">
          <app-icon name="rocket" [size]="40" />
        </span>

        <h1 class="mt-8 text-title-md font-bold text-heading">Em breve</h1>

        <p class="mx-auto mt-3 max-w-md text-sm text-muted">
          Estamos preparando algo incrível para você. Inscreva-se abaixo e seja o primeiro a saber
          quando lançarmos.
        </p>

        <div class="mt-8 grid grid-cols-4 gap-3">
          @for (unit of units(); track unit.label) {
            <div class="surface-card flex flex-col items-center rounded-2xl border px-2 py-4 shadow-theme-xs">
              <span class="text-title-sm font-bold tabular-nums text-heading sm:text-title-md">
                {{ pad(unit.value) }}
              </span>
              <span class="mt-1 text-xs font-medium uppercase tracking-wide text-muted">
                {{ unit.label }}
              </span>
            </div>
          }
        </div>

        <form
          (ngSubmit)="handleSubscribe()"
          class="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
        >
          <div class="relative flex-1">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="mail" [size]="18" />
            </span>
            <input
              type="email"
              required
              [(ngModel)]="email"
              name="email"
              placeholder="seu@email.com"
              class="h-11 w-full rounded-lg border border-themed bg-white pl-10 pr-3 text-sm text-body placeholder-gray-400 outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <button
            type="submit"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring"
          >
            <app-icon name="bell" [size]="18" />
            Avise-me
          </button>
        </form>
      </div>
    </div>
  `,
})
export class ComingSoonPageComponent implements OnInit, OnDestroy {
  private ui = inject(UiService);

  // Alvo fixo: ~30 dias a partir do carregamento do componente.
  private readonly target = Date.now() + 30 * 24 * 60 * 60 * 1000;

  protected email = '';
  protected timeLeft = signal<TimeLeft>(getTimeLeft(this.target));

  protected units = computed(() => {
    const t = this.timeLeft();
    return [
      { label: 'Dias', value: t.days },
      { label: 'Horas', value: t.hours },
      { label: 'Minutos', value: t.minutes },
      { label: 'Segundos', value: t.seconds },
    ];
  });

  private intervalId?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.ui.setPageTitle('Em breve');
    this.intervalId = setInterval(() => {
      this.timeLeft.set(getTimeLeft(this.target));
    }, 1000);
  }

  ngOnDestroy() {
    if (this.intervalId !== undefined) clearInterval(this.intervalId);
  }

  protected pad(value: number): string {
    return String(value).padStart(2, '0');
  }

  handleSubscribe() {
    this.ui.notifySuccess('Você será avisado!');
    this.email = '';
  }
}
