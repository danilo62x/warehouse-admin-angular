import { Injectable, computed, effect, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning' | 'info';
export type FontSize = 'sm' | 'base' | 'lg' | 'xl';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
  duration: number;
}

const THEME_DEFAULTS: Record<string, string> = {
  '--color-brand-500': '#465fff',
  '--color-brand-600': '#3641f5',
  '--color-success-500': '#12b76a',
  '--color-warning-500': '#f79009',
  '--color-error-500': '#f04438',
  '--color-blue-light-500': '#0ba5ec',
  '--tx-sidebar-bg': '#ffffff',
  '--tx-sidebar-text': '#475467',
  '--tx-sidebar-active-bg': '#ecf3ff',
  '--tx-body-bg': '#f9fafb',
  '--tx-card-bg': '#ffffff',
  '--tx-header-bg': '#ffffff',
  '--tx-border': '#e4e7ec',
  '--tx-text': '#344054',
  '--tx-text-heading': '#101828',
  '--tx-text-muted': '#667085',
};

interface PersistedState {
  darkMode: boolean;
  sidebarCollapsed: boolean;
  sidebarWidth: number;
  customTheme: Record<string, string>;
  cookiesAccepted: boolean;
  fontSize: FontSize;
}

const STORAGE_KEY = 'ui-state';

function loadPersisted(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

@Injectable({ providedIn: 'root' })
export class UiService {
  private toastId = 0;

  readonly darkMode = signal(false);
  readonly sidebarCollapsed = signal(false);
  readonly sidebarMobileOpen = signal(false);
  readonly sidebarWidth = signal(290);
  readonly pageTitle = signal('Dashboard');
  readonly toasts = signal<Toast[]>([]);
  readonly fontSize = signal<FontSize>('base');
  readonly customTheme = signal<Record<string, string>>({});
  readonly cookiesAccepted = signal(false);
  readonly showCookieBanner = signal(false);

  readonly sidebarStyleWidth = computed(() =>
    this.sidebarCollapsed() ? '90px' : `${this.sidebarWidth()}px`
  );

  constructor() {
    const persisted = loadPersisted();
    if (persisted.darkMode !== undefined) this.darkMode.set(persisted.darkMode);
    if (persisted.sidebarCollapsed !== undefined) this.sidebarCollapsed.set(persisted.sidebarCollapsed);
    if (persisted.sidebarWidth !== undefined) this.sidebarWidth.set(persisted.sidebarWidth);
    if (persisted.customTheme !== undefined) this.customTheme.set(persisted.customTheme);
    if (persisted.cookiesAccepted !== undefined) this.cookiesAccepted.set(persisted.cookiesAccepted);
    if (persisted.fontSize !== undefined) this.fontSize.set(persisted.fontSize);

    effect(() => {
      const state: PersistedState = {
        darkMode: this.darkMode(),
        sidebarCollapsed: this.sidebarCollapsed(),
        sidebarWidth: this.sidebarWidth(),
        customTheme: this.customTheme(),
        cookiesAccepted: this.cookiesAccepted(),
        fontSize: this.fontSize(),
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {}
    });

    this.applyTheme();
  }

  toggleDarkMode() {
    this.darkMode.update((v) => !v);
    this.applyTheme();
  }

  setDarkMode(val: boolean) {
    this.darkMode.set(val);
    this.applyTheme();
  }

  applyTheme() {
    const root = document.documentElement;
    if (this.darkMode()) root.classList.add('dark');
    else root.classList.remove('dark');
    for (const [k, v] of Object.entries(this.customTheme())) {
      root.style.setProperty(k, v);
    }
    this.applyFontSize();
  }

  setThemeVar(key: string, val: string) {
    this.customTheme.update((m) => ({ ...m, [key]: val }));
    document.documentElement.style.setProperty(key, val);
  }

  resetThemeVars() {
    for (const k of Object.keys(this.customTheme())) {
      document.documentElement.style.removeProperty(k);
    }
    this.customTheme.set({});
  }

  getThemeVar(key: string): string {
    return this.customTheme()[key] ?? THEME_DEFAULTS[key] ?? '#000000';
  }

  setFontSize(size: FontSize) {
    this.fontSize.set(size);
    this.applyFontSize();
  }

  applyFontSize() {
    const sizes: Record<FontSize, string> = { sm: '13px', base: '14px', lg: '15px', xl: '16px' };
    document.documentElement.style.fontSize = sizes[this.fontSize()];
  }

  toggleSidebar() {
    this.sidebarCollapsed.update((v) => !v);
  }

  setSidebarWidth(w: number) {
    this.sidebarWidth.set(Math.min(360, Math.max(200, w)));
  }

  toggleSidebarMobile(val?: boolean) {
    this.sidebarMobileOpen.set(val !== undefined ? val : !this.sidebarMobileOpen());
  }

  setPageTitle(title: string) {
    this.pageTitle.set(title);
    document.title = title ? `${title} — EstokPanel` : 'EstokPanel';
  }

  notify(message: string, type: ToastType = 'info', duration = 4000) {
    const id = ++this.toastId;
    this.toasts.update((arr) => [...arr, { id, message, type, duration }]);
    setTimeout(() => this.dismissToast(id), duration);
  }

  notifySuccess(message: string) {
    this.notify(message, 'success');
  }
  notifyError(message: string) {
    this.notify(message, 'error');
  }
  notifyWarning(message: string) {
    this.notify(message, 'warning');
  }

  dismissToast(id: number) {
    this.toasts.update((arr) => arr.filter((t) => t.id !== id));
  }

  acceptCookies() {
    this.cookiesAccepted.set(true);
    this.showCookieBanner.set(false);
  }
  declineCookies() {
    this.cookiesAccepted.set(false);
    this.showCookieBanner.set(false);
  }
  openCookieBanner() {
    this.showCookieBanner.set(true);
  }
  closeCookieBanner() {
    this.showCookieBanner.set(false);
  }
}
