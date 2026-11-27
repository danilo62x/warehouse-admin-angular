import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService, type FontSize } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { SwitchComponent } from '@app/components/ui/switch-toggle.component';

interface Palette {
  name: string;
  vars: Record<string, string>;
}

const PALETTES: Palette[] = [
  // Every palette MUST define ALL sidebar tokens so switching palettes resets prior selection.
  { name: 'Indigo (padrão)', vars: { '--color-brand-500': '#465fff', '--color-brand-600': '#3641f5', '--tx-sidebar-bg': '#ffffff', '--tx-sidebar-active-bg': '#ecf3ff', '--tx-sidebar-text': '#475467', '--tx-sidebar-text-active': '#465fff' } },
  { name: 'Esmeralda', vars: { '--color-brand-500': '#10b981', '--color-brand-600': '#059669', '--tx-sidebar-bg': '#0f3a2e', '--tx-sidebar-active-bg': 'rgba(16,185,129,0.18)', '--tx-sidebar-text': '#a7f3d0', '--tx-sidebar-text-active': '#ffffff' } },
  { name: 'Violeta', vars: { '--color-brand-500': '#8b5cf6', '--color-brand-600': '#7c3aed', '--tx-sidebar-bg': '#1e1b4b', '--tx-sidebar-active-bg': 'rgba(139,92,246,0.2)', '--tx-sidebar-text': '#c4b5fd', '--tx-sidebar-text-active': '#ffffff' } },
  { name: 'Tangerina', vars: { '--color-brand-500': '#f97316', '--color-brand-600': '#ea580c', '--tx-sidebar-bg': '#1c1917', '--tx-sidebar-active-bg': 'rgba(249,115,22,0.18)', '--tx-sidebar-text': '#fdba74', '--tx-sidebar-text-active': '#ffffff' } },
  { name: 'Rosa', vars: { '--color-brand-500': '#ec4899', '--color-brand-600': '#db2777', '--tx-sidebar-bg': '#2d1b35', '--tx-sidebar-active-bg': 'rgba(236,72,153,0.2)', '--tx-sidebar-text': '#f9a8d4', '--tx-sidebar-text-active': '#ffffff' } },
  { name: 'Ciano', vars: { '--color-brand-500': '#06b6d4', '--color-brand-600': '#0891b2', '--tx-sidebar-bg': '#083344', '--tx-sidebar-active-bg': 'rgba(6,182,212,0.2)', '--tx-sidebar-text': '#a5f3fc', '--tx-sidebar-text-active': '#ffffff' } },
];

const THEME_GROUPS = [
  { title: 'Cores principais', vars: [
    { key: '--color-brand-500', label: 'Primária' },
    { key: '--color-success-500', label: 'Sucesso' },
    { key: '--color-warning-500', label: 'Aviso' },
    { key: '--color-error-500', label: 'Perigo' },
    { key: '--color-blue-light-500', label: 'Info' },
  ]},
  { title: 'Menu lateral', vars: [
    { key: '--tx-sidebar-bg', label: 'Fundo' },
    { key: '--tx-sidebar-text', label: 'Texto' },
    { key: '--tx-sidebar-active-bg', label: 'Fundo ativo' },
  ]},
  { title: 'Layout', vars: [
    { key: '--tx-body-bg', label: 'Fundo da página' },
    { key: '--tx-card-bg', label: 'Cards' },
    { key: '--tx-header-bg', label: 'Header' },
    { key: '--tx-border', label: 'Bordas' },
  ]},
  { title: 'Tipografia', vars: [
    { key: '--tx-text-heading', label: 'Títulos' },
    { key: '--tx-text', label: 'Texto principal' },
    { key: '--tx-text-muted', label: 'Texto secundário' },
  ]},
];

const FONT_SIZES: Array<{ value: FontSize; label: string }> = [
  { value: 'sm', label: 'Pequena' },
  { value: 'base', label: 'Normal' },
  { value: 'lg', label: 'Grande' },
  { value: 'xl', label: 'Extra' },
];

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent, SwitchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Configurações</h1>
        <p class="mt-1 text-sm text-muted">Personalize a aparência, layout e preferências da conta.</p>
      </div>

      <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div class="xl:col-span-2 space-y-6">
          <app-card title="Aparência" subtitle="Tema, idioma e tamanho de fonte" icon="palette">
            <div class="space-y-5">
              <div>
                <label class="mb-2 block text-sm font-medium text-heading">Tema</label>
                <div class="flex gap-2">
                  <button type="button" class="inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition" [class]="!ui.darkMode() ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15' : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'" (click)="ui.setDarkMode(false)">
                    <app-icon name="sun" [size]="16" /> Claro
                  </button>
                  <button type="button" class="inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition" [class]="ui.darkMode() ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15' : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'" (click)="ui.setDarkMode(true)">
                    <app-icon name="moon" [size]="16" /> Escuro
                  </button>
                </div>
              </div>

              <div class="border-t border-themed pt-5">
                <label class="mb-2 block text-sm font-medium text-heading">Tamanho da fonte</label>
                <div class="flex flex-wrap gap-2">
                  @for (size of fontSizes; track size.value) {
                    <button type="button" class="inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition" [class]="ui.fontSize() === size.value ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15' : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'" (click)="ui.setFontSize(size.value)">{{ size.label }}</button>
                  }
                </div>
              </div>
            </div>
          </app-card>

          <app-card title="Paletas de cores" subtitle="Aplique um conjunto pré-definido" icon="palette">
            <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
              @for (p of palettes; track p.name; let idx = $index) {
                <button type="button" class="group overflow-hidden rounded-xl border-2 text-left transition" [class]="activePalette() === idx ? 'border-brand-500 shadow-theme-md' : 'border-themed hover:border-brand-300 hover:shadow-theme-sm'" (click)="applyPalette(idx)">
                  <div class="flex h-16">
                    <div class="flex flex-1 items-center justify-center" [style.background]="p.vars['--color-brand-500']">
                      @if (activePalette() === idx) {
                        <app-icon name="check" [size]="20" class="text-white" [strokeWidth]="2.5" />
                      }
                    </div>
                    <div class="flex w-6 flex-col justify-center gap-1 px-1.5" [style.background]="p.vars['--tx-sidebar-bg'] || '#1a2231'">
                      <span class="block h-[3px] rounded-sm bg-white/30"></span>
                      <span class="block h-[3px] rounded-sm bg-white/30"></span>
                      <span class="block h-[3px] rounded-sm bg-white/30"></span>
                    </div>
                  </div>
                  <div class="px-2 py-1.5 text-center text-xs font-medium text-heading" style="background: var(--tx-card-bg)">{{ p.name }}</div>
                </button>
              }
            </div>
          </app-card>

          <app-card title="Personalização avançada" subtitle="Ajuste cada cor individualmente" icon="settings">
            <div class="space-y-5">
              @for (group of themeGroups; track group.title) {
                <div>
                  <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{{ group.title }}</p>
                  <div class="space-y-2">
                    @for (def of group.vars; track def.key) {
                      <div class="flex items-center gap-3 rounded-lg border border-themed px-3 py-2">
                        <span class="flex-1 text-sm text-heading">{{ def.label }}</span>
                        <span class="h-5 w-5 shrink-0 rounded-md border border-themed" [style.background]="ui.getThemeVar(def.key)"></span>
                        <input type="color" [value]="ui.getThemeVar(def.key)" class="h-8 w-10" (input)="onColorChange(def.key, $event)" />
                      </div>
                    }
                  </div>
                </div>
              }

              <div class="flex items-center gap-3 border-t border-themed pt-4">
                <button type="button" class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-themed px-3 text-xs font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800" (click)="resetTheme()">
                  <app-icon name="reset" [size]="14" /> Restaurar padrões
                </button>
                <span class="text-xs text-muted">Remove todas as customizações e restaura as cores originais</span>
              </div>
            </div>
          </app-card>

          <app-card title="Layout" subtitle="Ajustes do menu lateral" icon="grid">
            <div class="space-y-5">
              <div>
                <div class="mb-2 flex items-center justify-between">
                  <label class="text-sm font-medium text-heading">Largura do menu</label>
                  <span class="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{{ ui.sidebarWidth() }}px</span>
                </div>
                <input type="range" min="200" max="360" step="5" [value]="ui.sidebarWidth()" (input)="onSidebarWidth($event)" class="w-full" />
                <div class="mt-1 flex justify-between text-xs text-muted">
                  <span>200px</span>
                  <span>360px</span>
                </div>
              </div>
              <div class="flex items-center justify-between rounded-lg border border-themed p-4">
                <div>
                  <p class="text-sm font-medium text-heading">Menu compacto</p>
                  <p class="text-xs text-muted">Mostra apenas ícones</p>
                </div>
                <app-switch [checked]="ui.sidebarCollapsed()" (checkedChange)="ui.toggleSidebar()" />
              </div>
            </div>
          </app-card>
        </div>

        <div class="space-y-6">
          <app-card title="Preview do tema" icon="eye">
            <div class="overflow-hidden rounded-xl border border-themed">
              <div class="flex h-32">
                <div class="flex w-12 flex-col gap-1.5 p-2" [style.background]="ui.getThemeVar('--tx-sidebar-bg')">
                  <span class="block h-2 rounded-sm" [style.background]="ui.getThemeVar('--color-brand-500')"></span>
                  <span class="block h-2 rounded-sm bg-white/20"></span>
                  <span class="block h-2 rounded-sm bg-white/20"></span>
                </div>
                <div class="flex-1" [style.background]="ui.getThemeVar('--tx-body-bg')">
                  <div class="h-6 border-b" [style.background]="ui.getThemeVar('--tx-header-bg')" [style.border-color]="ui.getThemeVar('--tx-border')"></div>
                  <div class="flex gap-1.5 p-2">
                    <div class="flex-1 rounded-md p-1" [style.background]="ui.getThemeVar('--tx-card-bg')">
                      <span class="block h-1 rounded-sm" [style.background]="ui.getThemeVar('--color-brand-500')"></span>
                    </div>
                    <div class="flex-1 rounded-md p-1" [style.background]="ui.getThemeVar('--tx-card-bg')">
                      <span class="block h-1 rounded-sm" [style.background]="ui.getThemeVar('--color-success-500')"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <dl class="mt-4 space-y-2 text-xs">
              <div class="flex justify-between"><dt class="text-muted">Largura do menu</dt><dd class="font-semibold text-heading">{{ ui.sidebarWidth() }}px</dd></div>
              <div class="flex justify-between"><dt class="text-muted">Estado</dt><dd class="font-semibold text-heading">{{ ui.sidebarCollapsed() ? 'Compacto' : 'Expandido' }}</dd></div>
              <div class="flex justify-between"><dt class="text-muted">Tema</dt><dd class="font-semibold text-heading">{{ ui.darkMode() ? 'Escuro' : 'Claro' }}</dd></div>
            </dl>
          </app-card>

          <app-card title="Cookies" icon="cookie">
            <div class="text-sm text-body">
              <p class="mb-3">Status: <span [class]="ui.cookiesAccepted() ? 'text-success-600 font-semibold' : 'text-warning-600 font-semibold'">{{ ui.cookiesAccepted() ? 'Aceitos' : 'Não aceitos' }}</span></p>
              <button type="button" class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-themed px-3 text-xs font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800" (click)="ui.openCookieBanner()">Reabrir banner</button>
            </div>
          </app-card>

          <app-card title="Sobre o template" icon="info">
            <ul class="space-y-2 text-sm text-body">
              <li><strong class="text-heading">Angular 19</strong> + standalone + signals</li>
              <li><strong class="text-heading">Tailwind CSS v4</strong> com <code class="text-xs">&#64;theme</code></li>
              <li><strong class="text-heading">TypeScript 5</strong> estrito</li>
            </ul>
          </app-card>
        </div>
      </div>
    </div>
  `,
})
export class SettingsPageComponent implements OnInit {
  protected ui = inject(UiService);
  protected palettes = PALETTES;
  protected themeGroups = THEME_GROUPS;
  protected fontSizes = FONT_SIZES;
  protected activePalette = signal(-1);

  ngOnInit() {
    this.ui.setPageTitle('Configurações');
  }

  applyPalette(idx: number) {
    this.activePalette.set(idx);
    for (const [k, v] of Object.entries(this.palettes[idx].vars)) {
      this.ui.setThemeVar(k, v);
    }
    this.ui.notifySuccess(`Paleta "${this.palettes[idx].name}" aplicada`);
  }

  onColorChange(key: string, e: Event) {
    this.activePalette.set(-1);
    this.ui.setThemeVar(key, (e.target as HTMLInputElement).value);
  }

  resetTheme() {
    this.ui.resetThemeVars();
    this.activePalette.set(-1);
    this.ui.notify('Tema restaurado para os padrões', 'info');
  }

  onSidebarWidth(e: Event) {
    this.ui.setSidebarWidth(Number((e.target as HTMLInputElement).value));
  }
}
