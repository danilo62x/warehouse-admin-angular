import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface StrengthInfo {
  label: string;
  color: string;
  text: string;
}

const STRENGTH: StrengthInfo[] = [
  { label: 'Muito fraca', color: 'bg-error-500', text: 'text-error-500' },
  { label: 'Fraca', color: 'bg-error-500', text: 'text-error-500' },
  { label: 'Razoável', color: 'bg-warning-500', text: 'text-warning-500' },
  { label: 'Boa', color: 'bg-success-500', text: 'text-success-500' },
  { label: 'Forte', color: 'bg-success-500', text: 'text-success-500' },
];

function passwordScore(pw: string): number {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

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
  selector: 'app-reset-password',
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
          <h1 class="mt-5 text-title-sm font-bold text-heading">Redefinir senha</h1>
          <p class="mt-2 text-center text-sm text-muted">Defina uma nova senha para sua conta.</p>
        </div>

        <div class="surface-card rounded-2xl border p-6 shadow-theme-lg md:p-8">
          @if (!token) {
            <div class="mb-5 rounded-lg bg-warning-50 px-4 py-2 text-center text-sm text-warning-500 dark:bg-warning-500/15">
              Link inválido ou expirado. Solicite um novo link de redefinição.
            </div>
          }
          <form [formGroup]="form" (ngSubmit)="handleSubmit()" class="space-y-5">
            <div>
              <label class="mb-2 block text-sm font-medium text-heading" for="password">Nova senha</label>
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
                <p class="mt-1.5 text-xs text-muted">Use 8+ caracteres, com letras, números e símbolos</p>
              }
            </div>

            @if (password()) {
              <div class="space-y-1.5">
                <div class="flex gap-1">
                  @for (i of [0, 1, 2, 3]; track i) {
                    <span
                      class="h-1.5 flex-1 rounded-full transition-colors"
                      [class]="i < score() ? strength().color : 'bg-gray-200 dark:bg-gray-700'"
                    ></span>
                  }
                </div>
                <p class="text-xs font-medium" [class]="strength().text">Força da senha: {{ strength().label }}</p>
              </div>
            }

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

            <button
              type="submit"
              [disabled]="loading()"
              class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring disabled:cursor-not-allowed disabled:opacity-60"
            >
              @if (loading()) {
                <span class="flex items-center gap-2">
                  <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                  Salvando...
                </span>
              } @else {
                Redefinir senha
              }
            </button>
          </form>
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
export class ResetPasswordPageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private ui = inject(UiService);

  protected token = this.route.snapshot.queryParamMap.get('token') ?? '';
  protected loading = signal(false);

  protected form = this.fb.group(
    {
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: matchPassword }
  );

  protected password = toSignal(this.form.get('password')!.valueChanges, { initialValue: '' });
  protected score = computed(() => passwordScore(this.password() ?? ''));
  protected strength = computed(() => STRENGTH[this.score()]);

  ngOnInit() {
    this.ui.setPageTitle('Redefinir senha');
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
    this.ui.notifySuccess('Senha redefinida com sucesso! Faça login com a nova senha.');
    this.router.navigateByUrl('/login');
  }
}
