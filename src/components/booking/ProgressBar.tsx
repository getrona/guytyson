import { useTranslations } from "next-intl";
import { MonoLabel } from "@/components/ui/MonoLabel";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const t = useTranslations("booking");

  const steps = [
    { number: 1, label: t("stepEvent") },
    { number: 2, label: t("stepBudget") },
    { number: 3, label: t("stepContact") },
  ];

  return (
    <div className="mb-12">
      {/* Mobile: Simple text */}
      <div className="md:hidden text-center">
        <MonoLabel className="text-gold">
          {t("step")} {currentStep} / {totalSteps}
        </MonoLabel>
      </div>

      {/* Desktop: Visual progress */}
      <div className="hidden md:flex items-center justify-between max-w-2xl mx-auto">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center flex-1">
            {/* Step circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-sm transition-colors ${
                  step.number === currentStep
                    ? "border-gold bg-gold text-ink"
                    : step.number < currentStep
                      ? "border-gold bg-transparent text-gold"
                      : "border-smoke bg-transparent text-ash"
                }`}
              >
                {step.number}
              </div>
              <MonoLabel
                className={`mt-2 text-xs whitespace-nowrap ${
                  step.number === currentStep
                    ? "text-gold"
                    : step.number < currentStep
                      ? "text-bone"
                      : "text-ash"
                }`}
              >
                {step.label}
              </MonoLabel>
            </div>

            {/* Connector line */}
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-4 transition-colors ${
                  step.number < currentStep ? "bg-gold" : "bg-smoke"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
