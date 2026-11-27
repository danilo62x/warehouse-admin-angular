import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '@app/core/services/auth.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, IconComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-100 px-4 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900">
      <div class="absolute inset-0 -z-10 overflow-hidden">
        <div class="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10"></div>
        <div class="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-warning-100/60 blur-3xl dark:bg-brand-700/10"></div>
      </div>

      <div class="w-full max-w-md">
        <div class="mb-6 flex flex-col items-center">
          <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-theme-md">
            <span class="text-2xl font-bold">A</span>
          </span>
          <h1 class="mt-5 text-title-sm font-bold text-heading">Bem-vindo de volta</h1>
          <p class="mt-2 text-sm text-muted">Faça login para acessar o painel</p>
        </div>

        <div class="surface-card rounded-2xl border p-6 shadow-theme-md md:p-8">
          <form (ngSubmit)="handleSubmit()" class="space-y-5">
            <div>
              <label class="mb-2 block text-sm font-medium text-heading" for="email">Email</label>
              <div class="relative">
                <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <app-icon name="mail" [size]="18" />
                </span>
                <input
                  id="email"
                  type="email"
                  required
                  [(ngModel)]="email"
                  name="email"
                  placeholder="seu@email.com"
                  class="h-11 w-full rounded-lg border border-themed bg-gray-50 pl-10 pr-3 text-sm text-body placeholder-gray-400 outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
                />
              </div>
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium text-heading" for="password">Senha</label>
              <div class="relative">
                <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <app-icon name="lock" [size]="18" />
                </span>
                <input
                  id="password"
                  [type]="showPassword() ? 'text' : 'password'"
                  required
                  [(ngModel)]="password"
                  name="password"
                  placeholder="••••••••"
                  class="h-11 w-full rounded-lg border border-themed bg-gray-50 pl-10 pr-10 text-sm text-body placeholder-gray-400 outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
                />
                <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" (click)="showPassword.set(!showPassword())">
                  <app-icon [name]="showPassword() ? 'eye-off' : 'eye'" [size]="18" />
                </button>
              </div>
            </div>

            <div class="flex items-center justify-between text-sm">
              <label class="flex items-center gap-2 text-body">
                <input type="checkbox" [(ngModel)]="remember" name="remember" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                Lembrar-me
              </label>
              <a routerLink="/forgot-password" class="font-medium text-brand-500 hover:text-brand-600">Esqueceu a senha?</a>
            </div>

            <button
              type="submit"
              [disabled]="loading()"
              class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring disabled:cursor-not-allowed disabled:opacity-60"
            >
              @if (loading()) {
                <span class="flex items-center gap-2">
                  <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                  Entrando...
                </span>
              } @else {
                Entrar
              }
            </button>

            @if (error()) {
              <p class="rounded-lg bg-error-50 px-4 py-2 text-center text-sm text-error-600 dark:bg-error-500/15 dark:text-error-500">{{ error() }}</p>
            }
          </form>

          <div class="mt-6 rounded-lg border border-dashed border-themed bg-gray-50/60 p-3 text-xs text-muted dark:bg-gray-900/40">
            <p class="font-medium text-body">Credenciais demo:</p>
            <p>admin&#64;template.com / admin123</p>
            <p>user&#64;template.com / user123</p>
          </div>
        </div>

        <p class="mt-6 text-center text-sm text-muted">
          Ainda não tem conta?
          <a routerLink="/register" class="font-medium text-brand-500 hover:text-brand-600">Criar conta</a>
        </p>
      </div>
    </div>
  `,
})
export class LoginPageComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  protected email = 'admin@template.com';
  protected password = 'admin123';
  protected remember = true;
  protected showPassword = signal(false);
  protected loading = signal(false);
  protected error = signal('');

  async handleSubmit() {
    this.error.set('');
    this.loading.set(true);
    const ok = await this.auth.login(this.email, this.password);
    this.loading.set(false);
    if (!ok) {
      this.error.set('Email ou senha incorretos');
      return;
    }
    const redirect = this.route.snapshot.queryParamMap.get('redirect') ?? '/dashboard';
    this.router.navigateByUrl(redirect);
  }
}
