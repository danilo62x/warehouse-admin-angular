import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { LandingNavComponent } from '@app/components/landing/landing-nav.component';
import { HeroSectionComponent } from '@app/components/landing/hero-section.component';
import { FeaturesSectionComponent } from '@app/components/landing/features-section.component';
import { PricingSectionComponent } from '@app/components/landing/pricing-section.component';
import { FaqSectionComponent } from '@app/components/landing/faq-section.component';
import { ContactSectionComponent } from '@app/components/landing/contact-section.component';
import { LandingFooterComponent } from '@app/components/landing/landing-footer.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    LandingNavComponent,
    HeroSectionComponent,
    FeaturesSectionComponent,
    PricingSectionComponent,
    FaqSectionComponent,
    ContactSectionComponent,
    LandingFooterComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-white dark:bg-gray-dark">
      <app-landing-nav />
      <main>
        <app-hero-section />
        <app-features-section />
        <app-pricing-section />
        <app-faq-section />
        <app-contact-section />
      </main>
      <app-landing-footer />
    </div>
  `,
})
export class LandingPageComponent implements OnInit {
  ngOnInit() {
    document.title = 'EstokPanel — O template admin que acelera seu produto';
  }
}
