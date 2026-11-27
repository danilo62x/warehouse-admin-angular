import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface NavLink {
  id: string;
  label: string;
}

const LINKS: NavLink[] = [
  { id: 'features', label: 'Recursos' },
  { id: 'pricing', label: 'Preços' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contato' },
];

@Component({
  selector: 'app-landing-nav',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="sticky top-0 z-50 w-full transition-colors"
      [class]="
        scrolled()
          ? 'surface-header border-b border-themed shadow-theme-sm backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-gray-dark/80'
          : 'border-b border-transparent'
      "
    >
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button type="button" (click)="scrollTo('hero')" class="flex items-center gap-2.5 focus-ring rounded-lg">
          <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-white shadow-theme-md">
            E
          </span>
          <span class="text-lg font-bold text-heading">EstokPanel</span>
        </button>

        <nav class="hidden items-center gap-1 md:flex">
          @for (link of links; track link.id) {
            <button
              type="button"
              (click)="scrollTo(link.id)"
              class="rounded-lg px-3 py-2 text-sm font-medium text-body transition hover:bg-gray-100 hover:text-heading dark:hover:bg-gray-800"
            >
              {{ link.label }}
            </button>
          }
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="ui.toggleDarkMode()"
            aria-label="Alternar tema"
            class="flex h-10 w-10 items-center justify-center rounded-full border border-themed text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <app-icon [name]="ui.darkMode() ? 'sun' : 'moon'" [size]="18" />
          </button>

          <a
            routerLink="/login"
            class="hidden h-10 items-center rounded-lg px-4 text-sm font-medium text-body transition hover:bg-gray-100 hover:text-heading dark:hover:bg-gray-800 sm:inline-flex"
          >
            Entrar
          </a>
          <a
            routerLink="/register"
            class="hidden h-10 items-center rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring sm:inline-flex"
          >
            Começar agora
          </a>

          <button
            type="button"
            (click)="open.set(!open())"
            aria-label="Abrir menu"
            [attr.aria-expanded]="open()"
            class="flex h-10 w-10 items-center justify-center rounded-full border border-themed text-body transition hover:bg-gray-50 dark:hover:bg-gray-800 md:hidden"
          >
            <app-icon [name]="open() ? 'x' : 'menu'" [size]="20" />
          </button>
        </div>
      </div>

      @if (open()) {
        <div class="surface-card border-t border-themed md:hidden">
          <nav class="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            @for (link of links; track link.id) {
              <button
                type="button"
                (click)="scrollTo(link.id)"
                class="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-body transition hover:bg-gray-100 hover:text-heading dark:hover:bg-gray-800"
              >
                {{ link.label }}
              </button>
            }
            <div class="mt-2 flex flex-col gap-2 border-t border-themed pt-3">
              <a
                routerLink="/login"
                (click)="open.set(false)"
                class="flex h-11 items-center justify-center rounded-lg border border-themed text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                Entrar
              </a>
              <a
                routerLink="/register"
                (click)="open.set(false)"
                class="flex h-11 items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600"
              >
                Começar agora
              </a>
            </div>
          </nav>
        </div>
      }
    </header>
  `,
})
export class LandingNavComponent {
  protected ui = inject(UiService);
  protected links = LINKS;
  protected open = signal(false);
  protected scrolled = signal(false);

  constructor() {
    this.onScroll();
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 8);
  }

  scrollTo(id: string) {
    this.open.set(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
