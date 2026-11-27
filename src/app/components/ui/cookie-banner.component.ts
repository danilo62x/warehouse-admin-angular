import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-cookie-banner',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (ui.showCookieBanner()) {
      <div class="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-2xl flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark sm:flex-row sm:items-center sm:gap-4 sm:p-5">
        <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-warning-50 text-warning-500 dark:bg-warning-500/15">
          <app-icon name="cookie" [size]="26" />
        </div>
        <div class="flex-1">
          <p class="text-sm font-semibold text-heading">Usamos cookies</p>
          <p class="mt-1 text-xs leading-relaxed text-muted">
            Utilizamos cookies para melhorar sua experiência, personalizar conteúdo e analisar o tráfego.
            Ao continuar navegando, você concorda com a nossa
            <a href="#" class="font-medium text-brand-500 hover:text-brand-600" (click)="onPolicy($event)">Política de Privacidade</a>.
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex h-9 items-center rounded-lg border border-themed px-3 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            (click)="ui.declineCookies()"
          >
            Recusar
          </button>
          <button
            type="button"
            class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600"
            (click)="ui.acceptCookies()"
          >
            <app-icon name="check" [size]="14" [strokeWidth]="2.5" /> Aceitar
          </button>
          <button type="button" (click)="ui.closeCookieBanner()" class="ml-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" aria-label="Fechar">
            <app-icon name="x" [size]="18" />
          </button>
        </div>
      </div>
    }
  `,
})
export class CookieBannerComponent implements OnInit {
  protected ui = inject(UiService);

  ngOnInit() {
    if (!this.ui.cookiesAccepted()) this.ui.openCookieBanner();
  }

  onPolicy(e: Event) {
    e.preventDefault();
    this.ui.notify('Abrindo política de privacidade...', 'info');
  }
}
