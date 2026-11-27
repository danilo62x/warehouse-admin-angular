import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';

function matchPassword(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirm = control.get('confirmPassword');
  if (!confirm) return null;
  if (confirm.value && password !== confirm.value) {
    confirm.setErrors({ ...(confirm.errors ?? {}), mismatch: true });
    return { mismatch: true };
  }
  if (confirm.errors) {
    const { mismatch, ...rest } = confirm.errors;
    confirm.setErrors(Object.keys(rest).length ? rest : null);
  }
  return null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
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
            <span class="text-2xl font-bold">A</span>
          </span>
          <h1 class="mt-5 text-title-sm font-bold text-heading">Criar conta</h1>
          <p class="mt-2 text-sm text-muted">Preencha os dados para começar</p>
        </div>

        <div class="surface-card rounded-2xl border p-6 shadow-theme-lg md:p-8">
          <form [formGroup]="form" (ngSubmit)="handleSubmit()" class="space-y-5">
            <div>
              <label class="mb-2 block text-sm font-medium text-heading" for="name">Nome</label>
              <input
                id="name"
                type="text"
                formControlName="name"
                autocomplete="name"
                placeholder="Seu nome completo"
                class="h-11 w-full rounded-lg border border-themed bg-gray-50 px-3 text-sm text-body placeholder-gray-400 outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
              @if (invalid('name')) {
                <p class="mt-1.5 text-xs text-error-500">Informe seu nome</p>
              }
            </div>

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

            <div>
              <label class="mb-2 block text-sm font-medium text-heading" for="password">Senha</label>
              <input
                id="password"
                type="password"
                formControlName="password"
                autocomplete="new-password"
                placeholder="••••••••"
                class="h-11 w-full rounded-lg border border-themed bg-gray-50 px-3 text-sm text-body placeholder-gray-400 outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
              @if (invalid('password')) {
                <p class="mt-1.5 text-xs text-error-500">
                  {{ form.get('password')?.hasError('required') ? 'Informe uma senha' : 'A senha deve ter ao menos 8 caracteres' }}
                </p>
              } @else {
                <p class="mt-1.5 text-xs text-muted">Mínimo de 8 caracteres</p>
              }
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium text-heading" for="confirmPassword">Confirmar senha</label>
              <input
                id="confirmPassword"
                type="password"
                formControlName="confirmPassword"
                autocomplete="new-password"
                placeholder="••••••••"
                class="h-11 w-full rounded-lg border border-themed bg-gray-50 px-3 text-sm text-body placeholder-gray-400 outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
              @if (invalid('confirmPassword')) {
                <p class="mt-1.5 text-xs text-error-500">
                  {{ form.get('confirmPassword')?.hasError('required') ? 'Confirme sua senha' : 'As senhas não conferem' }}
                </p>
              }
            </div>

            <div class="space-y-1.5">
              <label class="flex items-start gap-2 text-sm text-body">
                <input
                  type="checkbox"
                  formControlName="acceptTerms"
                  class="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                />
                <span>Li e aceito os termos de uso e a política de privacidade</span>
              </label>
              @if (invalid('acceptTerms')) {
                <p class="text-xs text-error-500">Você precisa aceitar os termos</p>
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
                  Criando conta...
                </span>
              } @else {
                Criar conta
              }
            </button>
          </form>
        </div>

        <p class="mt-6 text-center text-sm text-muted">
          Já tem uma conta?
          <a routerLink="/login" class="font-medium text-brand-500 hover:text-brand-600">Entrar</a>
        </p>
      </div>
    </div>
  `,
})
export class RegisterPageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private ui = inject(UiService);

  protected loading = signal(false);

  protected form = this.fb.group(
    {
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]],
    },
    { validators: matchPassword }
  );

  ngOnInit() {
    this.ui.setPageTitle('Criar conta');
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
    this.ui.notifySuccess('Conta criada com sucesso! Faça login para continuar.');
    this.router.navigateByUrl('/login');
  }
}
