import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { AVATAR_SIZE_MAP, AvatarSize } from './avatar.component';

@Component({
  selector: 'app-avatar-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="app-avatar-group flex -space-x-2">
      <ng-content />
      @if (extra() != null && extra()! > 0) {
        <span
          class="flex items-center justify-center rounded-full ring-2 bg-gray-200 font-bold text-gray-700 dark:bg-gray-700 dark:text-gray-200"
          [class]="sizeClass()"
          style="--tw-ring-color: var(--tx-card-bg)"
        >
          +{{ extra() }}
        </span>
      }
    </div>
  `,
  styles: [
    `
      .app-avatar-group app-avatar {
        border-radius: 9999px;
        --tw-ring-color: var(--tx-card-bg);
        box-shadow: 0 0 0 2px var(--tw-ring-color);
      }
    `,
  ],
})
export class AvatarGroupComponent {
  /** number of extra avatars hidden, shown as +N */
  extra = input<number>();
  size = input<AvatarSize>('md');

  protected sizeClass = computed(() => AVATAR_SIZE_MAP[this.size()]);
}
