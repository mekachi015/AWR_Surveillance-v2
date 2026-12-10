import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SurveillanceDataService } from '../../core/services/surveillance-data.service';
import { CheckListComponent } from '../../shared/components/check-list/check-list.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { HeroSplitComponent } from '../../shared/components/hero-split/hero-split.component';
import { IconTileComponent } from '../../shared/components/icon-tile/icon-tile.component';
import { PhotoFigureComponent } from '../../shared/components/photo-figure/photo-figure.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { StepListComponent } from '../../shared/components/step-list/step-list.component';

@Component({
  selector: 'app-services-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CheckListComponent,
    FooterComponent,
    HeroSplitComponent,
    IconTileComponent,
    PhotoFigureComponent,
    SectionHeadingComponent,
    StepListComponent,
  ],
  templateUrl: './services-page.component.html',
  styleUrl: './services-page.component.scss',
})
export class ServicesPageComponent {
  private readonly data = inject(SurveillanceDataService);

  protected readonly media = this.data.media;
  protected readonly services = this.data.services;
  protected readonly incidentSteps = this.data.incidentSteps;
  protected readonly partnerships = this.data.partnerships;
}
