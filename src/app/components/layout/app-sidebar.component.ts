import { ChangeDetectionStrategy, Component, HostListener, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { UiService } from '@app/core/services/ui.service';
import { AuthService } from '@app/core/services/auth.service';
import { MenuService, type MenuItem } from '@app/core/services/menu.service';
import { IconComponent } from '../ui/icon-base.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside
      [style.width]="ui.sidebarStyleWidth()"
      class="surface-sidebar fixed left-0 top-0 z-50 flex h-screen flex-col overflow-y-hidden border-r px-4 lg:static lg:translate-x-0"
      [class]="(ui.sidebarMobileOpen() ? 'translate-x-0 ' : '-translate-x-full ')
        + (dragging() ? 'transition-none select-none' : 'transition-[transform,width] duration-300')"
    >
      @if (!ui.sidebarCollapsed()) {
        <div
          class="absolute right-0 top-0 hidden h-full w-1.5 cursor-ew-resize lg:block group/handle"
          [style.background]="dragging() ? 'rgba(70, 95, 255, 0.4)' : ''"
          (mousedown)="startDrag($event)"
          (dblclick)="ui.setSidebarWidth(290)"
          title="Arraste para redimensionar • Duplo clique para resetar"
        >
          <span
            class="absolute right-0 top-1/2 h-12 w-1 -translate-y-1/2 rounded-l-full transition-all"
            [class]="dragging() ? 'bg-brand-500' : 'bg-transparent group-hover/handle:bg-brand-400'"
          ></span>
        </div>
      }

      <div class="flex items-center pt-7 pb-6" [class]="ui.sidebarCollapsed() ? 'justify-center' : 'justify-between'">
        <a routerLink="/dashboard" class="flex items-center gap-2.5">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white shadow-theme-sm">
            <span class="font-bold text-xs">EP</span>
          </span>
          @if (!ui.sidebarCollapsed()) {
            <span data-brand-text class="text-lg font-semibold">EstokPanel</span>
          }
        </a>
        @if (!ui.sidebarCollapsed()) {
          <button
            type="button"
            class="is-sidebar-inactive hidden h-8 w-8 items-center justify-center rounded-lg border border-themed lg:flex"
            (click)="ui.toggleSidebar()"
            title="Recolher menu"
          >
            <app-icon name="chevron-right" [size]="14" class="rotate-180" />
          </button>
        }
      </div>

      <div class="flex flex-col gap-4 overflow-y-auto no-scrollbar pb-4">
        @for (section of menu.sections; track section.title) {
          <nav>
            @if (!ui.sidebarCollapsed()) {
              <h3 class="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider">{{ section.title }}</h3>
            }
            <ul class="flex flex-col gap-1">
              @for (item of section.items; track item.label) {
                <li>
                  @if (item.href) {
                    <a
                      [routerLink]="item.href"
                      [class]="linkClass(isActive(item.href), false)"
                      [title]="ui.sidebarCollapsed() ? item.label : null"
                    >
                      <app-icon [name]="item.icon" [size]="20" />
                      @if (!ui.sidebarCollapsed()) { <span class="flex-1">{{ item.label }}</span> }
                    </a>
                  } @else if (item.children) {
                    <button
                      type="button"
                      [class]="linkClass(isGroupActive(item), false)"
                      (click)="toggleGroup(item.label)"
                      [title]="ui.sidebarCollapsed() ? item.label : null"
                    >
                      <app-icon [name]="item.icon" [size]="20" />
                      @if (!ui.sidebarCollapsed()) {
                        <span class="flex-1 text-left">{{ item.label }}</span>
                        <app-icon
                          name="chevron-down"
                          [size]="14"
                          [class]="'transition-transform ' + (isGroupOpen(item.label) ? 'rotate-180' : '')"
                        />
                      }
                    </button>
                    @if (isGroupOpen(item.label) && !ui.sidebarCollapsed()) {
                      <ul class="mt-1 ml-3 flex flex-col gap-1 border-l border-themed pl-3">
                        @for (child of item.children; track child.label) {
                          @if (child.href) {
                            <li>
                              <a [routerLink]="child.href" [class]="linkClass(isActive(child.href), true)">
                                <span class="flex-1">{{ child.label }}</span>
                              </a>
                            </li>
                          }
                        }
                      </ul>
                    }
                  }
                </li>
              }
            </ul>
          </nav>
        }
      </div>

      <div class="mt-auto border-t border-themed py-4">
        <button
          type="button"
          [class]="linkClass(false, false)"
          [title]="ui.sidebarCollapsed() ? 'Sair' : null"
          (click)="handleLogout()"
        >
          <app-icon name="logout" [size]="20" />
          @if (!ui.sidebarCollapsed()) { <span>Sair</span> }
        </button>
      </div>
    </aside>
  `,
})
export class SidebarComponent implements OnInit, OnDestroy {
  protected ui = inject(UiService);
  protected menu = inject(MenuService);
  private auth = inject(AuthService);
  private router = inject(Router);

  private openGroups = signal<Set<string>>(new Set());
  private currentPath = signal('');
  protected dragging = signal(false);

  private rafId = 0;
  private pendingWidth = 0;
  private routerSub?: Subscription;
  private dragMoveHandler?: (e: MouseEvent) => void;
  private dragStopHandler?: () => void;

  ngOnInit() {
    this.currentPath.set(this.router.url);
    this.routerSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.currentPath.set(e.urlAfterRedirects);
        this.autoOpenActiveGroups();
      });
    this.autoOpenActiveGroups();
  }

  ngOnDestroy() {
    this.routerSub?.unsubscribe();
    if (this.dragMoveHandler) document.removeEventListener('mousemove', this.dragMoveHandler);
    document.body.style.cursor = '';
  }

  isActive(href: string): boolean {
    const path = this.currentPath();
    return path === href || path.startsWith(href + '/');
  }

  isGroupActive(item: MenuItem): boolean {
    return !!item.children?.some((c) => c.href && this.isActive(c.href));
  }

  isGroupOpen(label: string): boolean {
    return this.openGroups().has(label);
  }

  toggleGroup(label: string) {
    this.openGroups.update((s) => {
      const next = new Set(s);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  }

  private autoOpenActiveGroups() {
    this.openGroups.update((s) => {
      const next = new Set(s);
      for (const section of this.menu.sections) {
        for (const item of section.items) {
          if (item.children && this.isGroupActive(item)) next.add(item.label);
        }
      }
      return next;
    });
  }

  linkClass(active: boolean, child: boolean): string {
    const base = `group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      this.ui.sidebarCollapsed() && !child ? 'justify-center' : ''
    } ${child ? 'py-1.5' : ''}`;
    return active ? `${base} is-sidebar-active` : `${base} is-sidebar-inactive`;
  }

  handleLogout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  startDrag(e: MouseEvent) {
    if (this.ui.sidebarCollapsed()) return;
    e.preventDefault();
    this.dragging.set(true);
    document.body.style.cursor = 'ew-resize';
    this.dragMoveHandler = (ev: MouseEvent) => {
      this.pendingWidth = ev.clientX;
      if (this.rafId) return;
      this.rafId = requestAnimationFrame(() => {
        this.ui.setSidebarWidth(this.pendingWidth);
        this.rafId = 0;
      });
    };
    this.dragStopHandler = () => {
      this.dragging.set(false);
      document.body.style.cursor = '';
      if (this.dragMoveHandler) document.removeEventListener('mousemove', this.dragMoveHandler);
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    };
    document.addEventListener('mousemove', this.dragMoveHandler);
    document.addEventListener('mouseup', this.dragStopHandler, { once: true });
  }
}
