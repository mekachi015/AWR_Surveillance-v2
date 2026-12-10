import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IncidentStep } from '../../../core/models/incident-step.model';

@Component({
  selector: 'app-step-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="steps">
      @for (step of steps(); track step.order) {
        <li class="step">
          <span class="step__number" aria-hidden="true">{{ step.order }}</span>
          <p><strong>{{ step.title }}</strong> – {{ step.description }}</p>
        </li>
      }
    </ol>
  `,
  styles: `
    .steps { display: grid; gap: 1.1rem; }
    .step { display: flex; align-items: flex-start; gap: 1rem; }
    .step__number {
      flex: none; display: inline-flex; align-items: center; justify-content: center;
      width: 2.25rem; height: 2.25rem; border-radius: 50%;
      background: var(--gold-500); color: var(--navy-900); font-weight: 800;
    }
    .step p { padding-top: 0.2rem; }
    .step strong { color: var(--navy-900); }
  `,
})
export class StepListComponent {
  readonly steps = input.required<readonly IncidentStep[]>();
}
