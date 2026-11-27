import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface FaqItem {
  q: string;
  a: string;
}

const FAQ: FaqItem[] = [
  {
    q: 'O que está incluído no template?',
    a: 'Você recebe o código-fonte completo em Angular 19 + Vite 6 + TypeScript, com dezenas de páginas e componentes prontos, dark mode, internacionalização, autenticação mockada e configuração de build otimizada.',
  },
  {
    q: 'Preciso saber TypeScript para usar?',
    a: 'Recomendamos conhecimento básico de Angular e TypeScript. O código é bem organizado e tipado, o que facilita a manutenção e reduz erros ao longo do desenvolvimento.',
  },
  {
    q: 'O template é responsivo e tem dark mode?',
    a: 'Sim. Todas as telas são mobile-first e totalmente responsivas, com suporte nativo a tema claro e escuro usando tokens de design consistentes.',
  },
  {
    q: 'Recebo atualizações futuras?',
    a: 'Sim. Todas as licenças incluem atualizações gratuitas com novos componentes, correções e melhorias de performance enquanto o produto estiver ativo.',
  },
  {
    q: 'Posso usar em projetos comerciais?',
    a: 'Com certeza. A licença permite uso em projetos comerciais e produtos para clientes. Consulte os termos completos para limites de revenda.',
  },
  {
    q: 'Como funciona o suporte?',
    a: 'Oferecemos suporte por email para todos os planos e suporte prioritário para os planos Pro e Enterprise, com tempos de resposta reduzidos.',
  },
];

@Component({
  selector: 'app-faq-section',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="faq" class="scroll-mt-20 py-20 md:py-28">
      <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <span class="text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            FAQ
          </span>
          <h2 class="mt-2 text-title-sm font-bold text-heading md:text-title-md">
            Perguntas frequentes
          </h2>
          <p class="mt-4 text-base text-muted md:text-lg">
            Tudo o que você precisa saber antes de começar.
          </p>
        </div>

        <ul class="mt-12 space-y-3">
          @for (item of faq; track item.q; let i = $index) {
            <li class="surface-card overflow-hidden rounded-xl border">
              <button
                type="button"
                class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                (click)="open.set(open() === i ? -1 : i)"
                [attr.aria-expanded]="open() === i"
              >
                <span class="text-sm font-semibold text-heading md:text-base">{{ item.q }}</span>
                <app-icon
                  name="chevron-down"
                  [size]="20"
                  class="shrink-0 text-muted transition-transform duration-300"
                  [class.rotate-180]="open() === i"
                />
              </button>
              <div
                class="grid transition-all duration-300 ease-in-out"
                [class]="open() === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
              >
                <div class="overflow-hidden">
                  <p class="px-5 pb-4 text-sm leading-relaxed text-muted">{{ item.a }}</p>
                </div>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class FaqSectionComponent {
  protected faq = FAQ;
  protected open = signal(0);
}
