import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { SidebarComponent } from './app-sidebar.component';
import { HeaderComponent } from './app-header.component';
import { FooterBarComponent } from './footer-bar.component';
import { ToastStackComponent } from '../ui/toast-stack.component';
import { CookieBannerComponent } from '../ui/cookie-banner.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent, FooterBarComponent, ToastStackComponent, CookieBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex h-screen overflow-hidden" style="background-color: var(--tx-body-bg)">
      <app-sidebar />

      @if (ui.sidebarMobileOpen()) {
        <div class="fixed inset-0 z-40 bg-gray-900/50 lg:hidden" (click)="ui.toggleSidebarMobile(false)"></div>
      }

      <div class="relative flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
        <app-header />
        <main class="flex-1">
          <div class="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
            <router-outlet />
          </div>
        </main>
        <app-footer />
      </div>

      <app-toast-stack />
      <app-cookie-banner />
    </div>
  `,
})
export class LayoutComponent {
  protected ui = inject(UiService);
}
