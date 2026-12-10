import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SurveillanceDataService } from '../../core/services/surveillance-data.service';
import { BrandLogoComponent } from '../../shared/components/brand-logo/brand-logo.component';
import { CheckListComponent } from '../../shared/components/check-list/check-list.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { HeroSplitComponent } from '../../shared/components/hero-split/hero-split.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { PhotoFigureComponent } from '../../shared/components/photo-figure/photo-figure.component';
import { PartnerStripComponent } from '../../shared/components/partner-strip/partner-strip.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BrandLogoComponent,
    CheckListComponent,
    FooterComponent,
    HeroSplitComponent,
    IconComponent,
    PartnerStripComponent,
    PhotoFigureComponent,
    SectionHeadingComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  private readonly data = inject(SurveillanceDataService);

  protected readonly media = this.data.media;
  protected readonly partners = this.data.partners;
  protected readonly capabilities = this.data.capabilities;
  protected readonly coverageNames = computed(() => this.data.coverageAreas.map((area) => area.name));
}
