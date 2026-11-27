import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-100 px-4 py-10 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900">
      <div class="absolute inset-0 -z-10 overflow-hidden">
        <div class="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10"></div>
        <div class="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-warning-100/60 blur-3xl dark:bg-brand-700/10"></div>
      </div>

      <div class="w-full max-w-md">
        <div class="mb-6 flex flex-col items-center">
          <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-theme-md">
            <app-icon name="lock" [size]="26" />
          </span>
          <h1 class="mt-5 text-title-sm font-bold text-heading">Esqueceu a senha</h1>
          <p class="mt-2 text-center text-sm text-muted">
            Informe seu e-mail e enviaremos um link para redefinir sua senha.
          </p>
        </div>

        <div class="surface-card rounded-2xl border p-6 shadow-theme-lg md:p-8">
          @if (sentTo()) {
            <div class="flex flex-col items-center text-center">
              <span class="flex h-14 w-14 items-center justify-center rounded-full bg-success-50 text-success-500 dark:bg-success-500/15">
                <app-icon name="check" [size]="28" />
              </span>
              <h2 class="mt-4 text-base font-semibold text-heading">Link enviado para seu e-mail</h2>
              <p class="mt-2 text-sm text-muted">
                Enviamos um link de redefinição para
                <span class="font-medium text-body">{{ sentTo() }}</span>. Verifique sua caixa de entrada e o spam.
              </p>
              <div class="mt-4 w-full rounded-lg border border-dashed border-themed bg-gray-50/60 p-3 text-xs text-muted dark:bg-gray-900/40">
                Não recebeu?
                <button
                  type="button"
                  (click)="sentTo.set(null)"
                  class="font-medium text-brand-500 hover:text-brand-600"
                >
                  Tentar outro e-mail
                </button>
              </div>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="handleSubmit()" class="space-y-5">
              <div>
                <label class="mb-2 block text-sm font-medium text-heading" for="email">Email</label>
                <input
                  id="email"
                  type="email"
                  formControlName="email"
                  autocomplete="email"
                  placeholder="seu@email.com"
                  class="h-11 w-full rounded-lg border border-themed bg-gray-50 px-3 text-sm text-body placeholder-gray-400 outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
                />
                @if (invalid('email')) {
                  <p class="mt-1.5 text-xs text-error-500">
                    {{ form.get('email')?.hasError('required') ? 'Informe seu e-mail' : 'E-mail inválido' }}
                  </p>
                }
              </div>
              <button
                type="submit"
                [disabled]="loading()"
                class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring disabled:cursor-not-allowed disabled:opacity-60"
              >
                @if (loading()) {
                  <span class="flex items-center gap-2">
                    <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                    Enviando...
                  </span>
                } @else {
                  Enviar link de redefinição
                }
              </button>
            </form>
          }
        </div>

        <p class="mt-6 text-center text-sm text-muted">
          <a routerLink="/login" class="font-medium text-brand-500 hover:text-brand-600">
            Voltar — Entrar
          </a>
        </p>
      </div>
    </div>
  `,
})
export class ForgotPasswordPageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private ui = inject(UiService);

  protected loading = signal(false);
  protected sentTo = signal<string | null>(null);

  protected form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  ngOnInit() {
    this.ui.setPageTitle('Esqueceu a senha');
  }

  protected invalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.touched && control.invalid;
  }

  async handleSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    await new Promise((r) => setTimeout(r, 700));
    this.loading.set(false);
    this.sentTo.set(this.form.value.email ?? '');
  }
}
