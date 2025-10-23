import { motion } from 'framer-motion';
import { CheckCircleIcon } from 'lucide-react';

export function StepSuccess() {
  return (
    <div className="text-center mb-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="inline-block mb-6"
      >
        <CheckCircleIcon className="w-24 h-24 text-primary" />
      </motion.div>

      <h2 className="text-4xl md:text-5xl font-bold mb-4">All set! 🎉</h2>
      <p className="text-xl text-muted-foreground mb-2">
        Your move quote request has been received
      </p>
      <p className="text-muted-foreground">
        Our move coordinator will reach out within <strong>15 minutes</strong>{' '}
        with your detailed quote!
      </p>
    </div>
  );
}
