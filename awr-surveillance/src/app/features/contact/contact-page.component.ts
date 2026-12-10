import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ContactField } from '../../core/models/contact-form.model';
import { ContactSubmissionService } from '../../core/services/contact-submission.service';
import { SurveillanceDataService } from '../../core/services/surveillance-data.service';
import { BrandLogoComponent } from '../../shared/components/brand-logo/brand-logo.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { HeroSplitComponent } from '../../shared/components/hero-split/hero-split.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { InfoCardComponent } from '../../shared/components/info-card/info-card.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-contact-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    BrandLogoComponent,
    FooterComponent,
    HeroSplitComponent,
    IconComponent,
    InfoCardComponent,
    SectionHeadingComponent,
  ],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss',
})
export class ContactPageComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly submission = inject(ContactSubmissionService);
  private readonly data = inject(SurveillanceDataService);

  protected readonly media = this.data.media;
  protected readonly contactDetails = this.data.contactDetails;
  protected readonly registrationItems = this.data.registrationItems;

  protected readonly status = this.submission.status;
  protected readonly lastSubmission = this.submission.lastSubmission;
  protected readonly referenceCode = this.submission.referenceCode;

  protected readonly form = this.fb.group({
    name: this.fb.control('', this.submission.validators.name),
    email: this.fb.control('', this.submission.validators.email),
    message: this.fb.control('', this.submission.validators.message),
  });

  private readonly formEl = viewChild.required<ElementRef<HTMLFormElement>>('formEl');

  /** Error copy for a field, shown only after the visitor has touched it or tried to send. */
  protected errorFor(field: ContactField): string | null {
    const control = this.form.controls[field];
    return control.touched || control.dirty ? this.submission.errorMessage(field, control.errors) : null;
  }

  protected async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.formEl().nativeElement.querySelector<HTMLElement>('.is-invalid')?.focus();
      return;
    }
    const sent = await this.submission.submit(this.form.getRawValue());
    if (sent) this.form.reset();
  }

  protected sendAnother(): void {
    this.submission.reset();
  }
}
