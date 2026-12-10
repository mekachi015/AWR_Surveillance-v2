export interface ContactFormValue {
  name: string;
  email: string;
  message: string;
}

export type ContactField = keyof ContactFormValue;

export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';
