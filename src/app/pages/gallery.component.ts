import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

type MediaType = 'image' | 'video';
type Tab = 'all' | 'image' | 'video';

interface Media {
  id: string;
  title: string;
  type: MediaType;
  meta: string;
  /** Imagem (ou poster do vídeo) — Lorem Picsum, livre de direitos autorais */
  thumb: string;
  /** URL do vídeo (Blender open movies / amostras públicas — Creative Commons) */
  video?: string;
  span: boolean;
}

// Mídia 100% livre de direitos autorais:
//  • Imagens: Lorem Picsum (picsum.photos) — domínio público, sem atribuição.
//  • Vídeos: Big Buck Bunny (Blender CC-BY) e flower (MDN CC0) via hosts públicos estáveis.
const pic = (seed: string, w = 800, h = 600) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const VID_BBB720 = 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4';
const VID_BBB360 = 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4';
const VID_FLOWER = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const VID_BBB_W3 = 'https://www.w3schools.com/html/mov_bbb.mp4';

const MEDIA: Media[] = [
  { id: '1', title: 'Pôr do sol na praia', type: 'image', meta: '1920 × 1080', thumb: pic('praia', 800, 1100), span: true },
  { id: '2', title: 'Montanhas ao amanhecer', type: 'image', meta: '2400 × 1600', thumb: pic('montanha'), span: false },
  { id: '3', title: 'Tour pelo escritório', type: 'video', meta: '00:10 · MP4', thumb: pic('escritorio'), video: VID_BBB720, span: false },
  { id: '4', title: 'Arquitetura moderna', type: 'image', meta: '1600 × 2000', thumb: pic('arquitetura', 800, 1100), span: true },
  { id: '5', title: 'Lançamento do produto', type: 'video', meta: '00:06 · MP4', thumb: pic('produto'), video: VID_FLOWER, span: false },
  { id: '6', title: 'Floresta tropical', type: 'image', meta: '2048 × 1365', thumb: pic('floresta'), span: false },
  { id: '7', title: 'Cidade à noite', type: 'image', meta: '1920 × 1280', thumb: pic('cidade'), span: false },
  { id: '8', title: 'Depoimento de cliente', type: 'video', meta: '00:10 · MP4', thumb: pic('depoimento', 800, 1100), video: VID_BBB_W3, span: true },
  { id: '9', title: 'Detalhe de textura', type: 'image', meta: '1500 × 1500', thumb: pic('textura'), span: false },
  { id: '10', title: 'Equipe em reunião', type: 'image', meta: '2200 × 1400', thumb: pic('equipe'), span: false },
  { id: '11', title: 'Bastidores do evento', type: 'video', meta: '00:10 · MP4', thumb: pic('evento'), video: VID_BBB360, span: false },
  { id: '12', title: 'Paisagem minimalista', type: 'image', meta: '1920 × 1080', thumb: pic('paisagem', 800, 1100), span: true },
];

const TABS: { id: Tab; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'image', label: 'Imagens' },
  { id: 'video', label: 'Vídeos' },
];

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Galeria</h1>
          <p class="mt-1 text-sm text-muted">Imagens e vídeos da sua biblioteca de mídia.</p>
        </div>
        <div class="inline-flex rounded-lg border border-themed p-0.5">
          @for (t of tabs; track t.id) {
            <button
              (click)="selectTab(t.id)"
              class="rounded-md px-4 py-1.5 text-sm font-medium transition"
              [class]="tab() === t.id ? 'bg-brand-500 text-white' : 'text-muted hover:bg-gray-50 dark:hover:bg-gray-800'"
            >
              {{ t.label }}
            </button>
          }
        </div>
      </div>

      <div class="grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        @for (m of filtered(); track m.id; let idx = $index) {
          <button
            (click)="lightboxIndex.set(idx)"
            class="group relative overflow-hidden rounded-2xl border border-themed text-left shadow-theme-sm"
            [class]="m.span ? 'row-span-2' : ''"
          >
            <div
              class="h-full w-full bg-gray-800 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              [style.background-image]="'url(' + m.thumb + ')'"
            ></div>
            @if (m.type === 'video') {
              <span class="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gray-900/60 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                <app-icon name="eye" [size]="12" /> Vídeo
              </span>
            }
            <div class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-gray-900/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <p class="text-sm font-semibold text-white">{{ m.title }}</p>
              <p class="text-xs text-white/70">{{ m.meta }}</p>
            </div>
            <span class="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-gray-700 opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:bg-gray-900/80 dark:text-gray-100">
              <app-icon name="grid" [size]="16" />
            </span>
          </button>
        }
      </div>

      @if (filtered().length === 0) {
        <div class="surface-card rounded-2xl border p-12 text-center text-sm text-muted shadow-theme-sm">
          Nenhuma mídia nesta categoria.
        </div>
      }

      <!-- Lightbox -->
      @if (active(); as act) {
        <div
          class="fixed inset-0 z-[80] flex items-center justify-center bg-gray-900/80 p-4 backdrop-blur-sm"
          (click)="onBackdrop($event)"
        >
          <button
            (click)="close()"
            class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Fechar"
          >
            <app-icon name="x" [size]="22" />
          </button>

          <button
            (click)="prev()"
            class="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Anterior"
          >
            <app-icon name="chevron-right" [size]="24" class="rotate-180" />
          </button>

          <div class="w-full max-w-3xl">
            <div class="flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl bg-gray-950 shadow-theme-xl">
              @if (act.type === 'video') {
                <video
                  [src]="act.video"
                  [poster]="act.thumb"
                  controls
                  autoplay
                  playsinline
                  class="h-full w-full object-contain"
                ></video>
              } @else {
                <img [src]="act.thumb" [alt]="act.title" class="h-full w-full object-contain" />
              }
            </div>
            <div class="mt-4 flex items-center justify-between">
              <div>
                <p class="text-base font-semibold text-white">{{ act.title }}</p>
                <p class="text-sm text-white/60">
                  {{ act.type === 'video' ? 'Vídeo' : 'Imagem' }} · {{ act.meta }}
                </p>
              </div>
              <span class="text-sm text-white/60">{{ (lightboxIndex() ?? 0) + 1 }} / {{ filtered().length }}</span>
            </div>
          </div>

          <button
            (click)="next()"
            class="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:bottom-auto"
            aria-label="Próximo"
          >
            <app-icon name="chevron-right" [size]="24" />
          </button>
        </div>
      }
    </div>
  `,
})
export class GalleryPageComponent {
  private ui = inject(UiService);

  protected tabs = TABS;
  protected tab = signal<Tab>('all');
  protected lightboxIndex = signal<number | null>(null);

  protected filtered = computed(() => MEDIA.filter((m) => this.tab() === 'all' || m.type === this.tab()));

  protected active = computed(() => {
    const i = this.lightboxIndex();
    return i !== null ? (this.filtered()[i] ?? null) : null;
  });

  constructor() {
    this.ui.setPageTitle('Galeria');
  }

  selectTab(t: Tab) {
    this.tab.set(t);
    this.lightboxIndex.set(null);
  }

  close() {
    this.lightboxIndex.set(null);
  }

  prev() {
    this.lightboxIndex.update((i) => (i === null ? null : (i - 1 + this.filtered().length) % this.filtered().length));
  }

  next() {
    this.lightboxIndex.update((i) => (i === null ? null : (i + 1) % this.filtered().length));
  }

  onBackdrop(e: MouseEvent) {
    if (e.target === e.currentTarget) this.close();
  }
}
