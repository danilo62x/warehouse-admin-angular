import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';

const WEIGHTS = [
  { class: 'font-light', value: 300, label: 'Light' },
  { class: 'font-normal', value: 400, label: 'Normal' },
  { class: 'font-medium', value: 500, label: 'Medium' },
  { class: 'font-semibold', value: 600, label: 'Semibold' },
  { class: 'font-bold', value: 700, label: 'Bold' },
  { class: 'font-extrabold', value: 800, label: 'Extra Bold' },
];

const SIZES = [
  { class: 'text-xs', label: 'Tamanho XS (0.75rem)' },
  { class: 'text-sm', label: 'Tamanho SM (0.875rem)' },
  { class: 'text-base', label: 'Tamanho Base (1rem)' },
  { class: 'text-lg', label: 'Tamanho LG (1.125rem)' },
  { class: 'text-xl', label: 'Tamanho XL (1.25rem)' },
  { class: 'text-2xl', label: 'Tamanho 2XL (1.5rem)' },
];

const COLORS = [
  { class: 'text-brand-500', label: 'Primary' },
  { class: 'text-success-600', label: 'Success' },
  { class: 'text-warning-600', label: 'Warning' },
  { class: 'text-error-500', label: 'Danger' },
  { class: 'text-blue-light-500', label: 'Info' },
  { class: 'text-heading', label: 'Heading' },
  { class: 'text-body', label: 'Body' },
  { class: 'text-muted', label: 'Muted' },
];

const SCALE = [
  { label: 'Display', size: '3rem', usage: 'Hero, titles', bold: true },
  { label: 'H1', size: '2.25rem', usage: 'Page title', bold: true },
  { label: 'H2', size: '1.875rem', usage: 'Section', bold: true },
  { label: 'H3', size: '1.5rem', usage: 'Card title', bold: true },
  { label: 'Body', size: '1rem', usage: 'Default text', bold: false },
  { label: 'Small', size: '0.875rem', usage: 'Labels', bold: false },
  { label: 'Caption', size: '0.75rem', usage: 'Meta, badges', bold: false },
  { label: 'Tiny', size: '0.625rem', usage: 'Footnotes', bold: false },
];

@Component({
  selector: 'app-typography',
  standalone: true,
  imports: [CardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Tipografia</h1>
        <p class="mt-1 text-sm text-muted">Sistema editorial completo com escala, pesos e cores.</p>
      </div>

      <app-card title="Títulos" icon="type">
        <div class="space-y-3">
          <div class="flex items-baseline justify-between border-b border-themed pb-3"><h1 class="font-bold text-heading text-title-md">Heading 1</h1><code class="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-muted dark:bg-gray-800">h1.text-title-md</code></div>
          <div class="flex items-baseline justify-between border-b border-themed pb-3"><h2 class="font-bold text-heading text-title-sm">Heading 2</h2><code class="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-muted dark:bg-gray-800">h2.text-title-sm</code></div>
          <div class="flex items-baseline justify-between border-b border-themed pb-3"><h3 class="font-bold text-heading text-2xl">Heading 3</h3><code class="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-muted dark:bg-gray-800">h3.text-2xl</code></div>
          <div class="flex items-baseline justify-between border-b border-themed pb-3"><h4 class="font-bold text-heading text-xl">Heading 4</h4><code class="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-muted dark:bg-gray-800">h4.text-xl</code></div>
          <div class="flex items-baseline justify-between border-b border-themed pb-3"><h5 class="font-bold text-heading text-lg">Heading 5</h5><code class="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-muted dark:bg-gray-800">h5.text-lg</code></div>
          <div class="flex items-baseline justify-between"><h6 class="font-bold text-heading text-base">Heading 6</h6><code class="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-muted dark:bg-gray-800">h6.text-base</code></div>
        </div>
      </app-card>

      <app-card title="Pesos de fonte" icon="type">
        <div class="space-y-3">
          @for (w of weights; track w.class) {
            <div class="flex items-baseline justify-between">
              <p class="text-lg text-heading" [class]="w.class">{{ w.label }} — {{ w.value }}</p>
              <code class="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-muted dark:bg-gray-800">{{ w.class }}</code>
            </div>
          }
        </div>
      </app-card>

      <div class="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <app-card title="Tamanhos de texto" icon="type">
          <div class="space-y-2">
            @for (s of sizes; track s.class) {
              <p class="text-heading" [class]="s.class">{{ s.label }} <code class="ml-2 rounded bg-gray-100 px-1.5 py-0.5 text-xs text-muted dark:bg-gray-800">{{ s.class }}</code></p>
            }
          </div>
        </app-card>
        <app-card title="Transformações" icon="type">
          <div class="space-y-3 text-base">
            <p class="capitalize text-body">capitalized text</p>
            <p class="lowercase text-body">LOWERCASE TEXT</p>
            <p class="uppercase text-body">uppercase text</p>
            <p class="italic text-body">Texto em itálico</p>
            <p class="text-body"><del>Texto riscado</del></p>
            <p class="text-body"><u>Texto sublinhado</u></p>
            <p class="text-body">Texto com <mark class="bg-warning-100 px-1 dark:bg-warning-500/30 dark:text-warning-100">destaque</mark></p>
          </div>
        </app-card>
      </div>

      <app-card title="Cores de texto" icon="palette">
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          @for (c of colors; track c.class) {
            <div class="rounded-lg border border-themed p-3">
              <p class="text-base font-semibold" [class]="c.class">{{ c.label }}</p>
              <code class="text-[10px] text-muted">{{ c.class }}</code>
            </div>
          }
        </div>
      </app-card>

      <app-card title="Escala do design system" icon="type">
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          @for (s of scale; track s.label) {
            <div class="flex flex-col items-center rounded-xl border border-themed p-4">
              <p class="text-heading" [style.font-size]="s.size" [style.font-weight]="s.bold ? 700 : 400" style="line-height: 1.2">Aa</p>
              <p class="mt-3 text-sm font-semibold text-heading">{{ s.label }}</p>
              <p class="text-xs text-muted">{{ s.size }} · {{ s.usage }}</p>
            </div>
          }
        </div>
      </app-card>
    </div>
  `,
})
export class TypographyPageComponent implements OnInit {
  private ui = inject(UiService);
  protected weights = WEIGHTS;
  protected sizes = SIZES;
  protected colors = COLORS;
  protected scale = SCALE;
  ngOnInit() {
    this.ui.setPageTitle('Tipografia');
  }
}
