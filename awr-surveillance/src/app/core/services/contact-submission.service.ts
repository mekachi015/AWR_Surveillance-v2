import { Injectable, signal } from '@angular/core';
import { ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ContactField, ContactFormValue, SubmissionStatus } from '../models/contact-form.model';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Client-side only: owns the validation rules, the error copy and the
 * simulated "send" state. No HTTP request is ever made.
 */
@Injectable({ providedIn: 'root' })
export class ContactSubmissionService {
  readonly validators: Record<ContactField, ValidatorFn[]> = {
    name: [Validators.required, Validators.minLength(2), Validators.maxLength(80)],
    email: [Validators.required, Validators.pattern(EMAIL_PATTERN)],
    message: [Validators.required, Validators.minLength(10), Validators.maxLength(1000)],
  };

  readonly status = signal<SubmissionStatus>('idle');
  readonly lastSubmission = signal<ContactFormValue | null>(null);
  readonly referenceCode = signal<string | null>(null);

  /** Plain-language error for a field, or null when it is valid. */
  errorMessage(field: ContactField, errors: ValidationErrors | null): string | null {
    if (!errors) return null;
    if (errors['required']) {
      return {
        name: 'Please enter your name.',
        email: 'Please enter your email address.',
        message: 'Please tell us how we can help.',
      }[field];
    }
    if (errors['minlength']) {
      const min = errors['minlength'].requiredLength;
      return field === 'message'
        ? `Please write at least ${min} characters so we can help.`
        : `Please enter at least ${min} characters.`;
    }
    if (errors['maxlength']) {
      return `Please keep this under ${errors['maxlength'].requiredLength} characters.`;
    }
    if (errors['pattern']) return 'Please enter a valid email, like name@example.com.';
    return 'Please check this field.';
  }

  /** Simulates sending. Resolves true on success. */
  async submit(value: ContactFormValue): Promise<boolean> {
    if (this.status() === 'submitting') return false;
    this.status.set('submitting');
    try {
      await new Promise<void>((resolve) => setTimeout(resolve, 900));
      this.lastSubmission.set(value);
      this.referenceCode.set('AWR-' + Math.random().toString(36).slice(2, 8).toUpperCase());
      this.status.set('success');
      return true;
    } catch {
      this.status.set('error');
      return false;
    }
  }

  reset(): void {
    this.status.set('idle');
    this.lastSubmission.set(null);
    this.referenceCode.set(null);
  }
}
