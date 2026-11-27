import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'offline' | 'busy';

export const AVATAR_SIZE_MAP: Record<AvatarSize, string> = {
  xs: 'h-7 w-7 text-[10px]',
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-16 w-16 text-lg',
};

const STATUS_SIZE: Record<AvatarSize, string> = {
  xs: 'h-2 w-2',
  sm: 'h-2.5 w-2.5',
  md: 'h-3 w-3',
  lg: 'h-3.5 w-3.5',
  xl: 'h-4 w-4',
};

const STATUS_COLOR: Record<AvatarStatus, string> = {
  online: 'bg-success-500',
  offline: 'bg-gray-400',
  busy: 'bg-error-500',
};

function initials(name?: string) {
  if (!name) return '?';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

@Component({
  selector: 'app-avatar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="relative inline-flex shrink-0">
      @if (src()) {
        <img [src]="src()" [alt]="name() ?? ''" class="rounded-full object-cover" [class]="sizeClass()" />
      } @else {
        <span class="flex items-center justify-center rounded-full bg-brand-500 font-bold text-white" [class]="sizeClass()">
          {{ initials() }}
        </span>
      }
      @if (status()) {
        <span
          class="absolute bottom-0 right-0 rounded-full border-2"
          [class]="statusSizeClass() + ' ' + statusColorClass()"
          style="border-color: var(--tx-card-bg)"
        ></span>
      }
    </span>
  `,
})
export class AvatarComponent {
  src = input<string>();
  name = input<string>();
  size = input<AvatarSize>('md');
  status = input<AvatarStatus>();

  protected sizeClass = computed(() => AVATAR_SIZE_MAP[this.size()]);
  protected statusSizeClass = computed(() => STATUS_SIZE[this.size()]);
  protected statusColorClass = computed(() => {
    const s = this.status();
    return s ? STATUS_COLOR[s] : '';
  });
  protected initials = computed(() => initials(this.name()));
}
