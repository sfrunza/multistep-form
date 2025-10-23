import { Truck } from 'lucide-react';
import { motion } from 'framer-motion';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="mb-4">
      <div className="relative h-16">
        {/* Progress track */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-foreground/10 rounded-full -translate-y-1/2">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        </div>

        {/* Animated truck */}
        <motion.div
          className="absolute top-4 -translate-y-1/2"
          initial={{ left: '0%' }}
          animate={{ left: `${progress}%` }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ marginLeft: '-1.5rem' }}
        >
          <div className="flex items-center justify-center relative p-3">
            {/* <Truck className="w-6 h-6" /> */}
            <span className="text-4xl rotate-y-180 absolute">🚚</span>
          </div>
        </motion.div>
      </div>
      <p className="text-sm text-muted-foreground">
        Step {currentStep + 1} of {totalSteps + 1}
      </p>
    </div>
  );
}
