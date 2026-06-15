import { Check } from 'lucide-react';

/**
 * Wizard stepper — the onboarding flow's signature element.
 * Vertical "ledger" rail on desktop, horizontal strip on mobile (via CSS).
 * Steps can only be jumped to if completed or the current step (edit-previous-step).
 */
export function Stepper({ steps, currentStep, completedSteps, onStepClick }) {
  return (
    <nav className="stepper" aria-label="Onboarding steps">
      {steps.map((step) => {
        const isCompleted = completedSteps.includes(step.number);
        const isActive = step.number === currentStep;
        const isReachable = isCompleted || isActive || step.number === Math.max(...completedSteps, 0) + 1;

        return (
          <button
            key={step.number}
            type="button"
            className={`stepper-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
            onClick={() => isReachable && onStepClick(step.number)}
            disabled={!isReachable}
            aria-current={isActive ? 'step' : undefined}
          >
            <span className="stepper-marker">{isCompleted ? <Check size={14} /> : step.number}</span>
            <span className="stepper-text">
              <span className="stepper-title">{step.title}</span>
              <span className="stepper-desc">{step.description}</span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
