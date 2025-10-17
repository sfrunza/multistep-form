import { cn } from '@/lib/utils';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export const StepIndicator = ({
  currentStep,
  totalSteps,
}: StepIndicatorProps) => {
  return (
    <div className="w-full px-10 mb-10">
      <div className="flex justify-between gap-6">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const isCompleted = currentStep > index + 1;
          const isCurrent = currentStep === index + 1;

          return (
            <div
              key={index}
              style={{
                width: `calc(100% / ${totalSteps})`,
              }}
              className={cn('bg-foreground/20 h-2 rounded-full', {
                'bg-primary': isCompleted || isCurrent,
              })}
            ></div>
          );
        })}
      </div>
    </div>
  );
};
