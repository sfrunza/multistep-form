import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { stepOneSchema, type StepOneFormData } from './schemas';
import { DeliveryDateStep } from './steps/new/delivery-date-step';
import { FromZipStep } from './steps/new/from-zip-step';
import { MoveSizeStep } from './steps/new/move-size-step';
import { MovingDateStep } from './steps/new/moving-date-step';
import { ServiceStep } from './steps/new/service-step';
import { ToZipStep } from './steps/new/to-zip-step';
import { toast } from 'sonner';
// import { StepIndicator } from './components/step-indicator';

const stepSchemas = {
  movingDate: stepOneSchema.pick({ movingDate: true }),
  movingService: stepOneSchema.pick({ movingService: true }),
  deliveryDate: stepOneSchema.pick({ deliveryDate: true }),
  fromZip: stepOneSchema.pick({ fromZip: true }),
  toZip: stepOneSchema.pick({ toZip: true }),
  size: stepOneSchema.pick({ size: true }),
};

export function MultistepForm() {
  const [currentStep, setCurrentStep] =
    useState<keyof typeof stepSchemas>('movingDate');
  const [direction, setDirection] = useState(1);
  const animationRef = useRef(null);

  // Form instances for each step
  const stepOneForm = useForm<StepOneFormData>({
    resolver: zodResolver(stepOneSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      movingDate: null,
      deliveryDate: null,
      fromZip: '',
      toZip: '',
      movingService: '',
      size: '',
      // startTime: '',
      // packingService: '',
      // floorOrigin: '3',
      // floorDestination: '6',
      // firstName: '',
      // lastName: '',
      // email: '',
      // phone: '',
    },
  });
  const getNextStep = (values: any): keyof typeof stepSchemas | null => {
    switch (currentStep) {
      case 'movingDate':
        return 'movingService';

      case 'movingService':
        return values.movingService === '4' ? 'deliveryDate' : 'fromZip';

      case 'deliveryDate':
        return 'fromZip';

      case 'fromZip':
        return 'toZip';

      case 'toZip':
        return 'size';

      case 'size':
        return null; // end of flow

      default:
        return null;
    }
  };

  const getPreviousStep = (values: any): keyof typeof stepSchemas | null => {
    switch (currentStep) {
      case 'movingService':
        return 'movingDate';
      case 'deliveryDate':
        return 'movingService';
      case 'fromZip':
        // if service was 4, go back to deliveryDate, else movingService
        return values.movingService === '4' ? 'deliveryDate' : 'movingService';
      case 'toZip':
        return 'fromZip';
      case 'size':
        return 'toZip';
      default:
        return null;
    }
  };

  // const stepSchemas = [
  //   stepOneSchema.pick({ movingDate: true }),
  //   // z
  //   //   .object({
  //   //     movingService: stepOneSchema.shape.movingService,
  //   //     deliveryDate: stepOneSchema.shape.deliveryDate,
  //   //   })
  //   //   .refine(
  //   //     (data) => {
  //   //       if (Number(data.movingService) === 4) {
  //   //         return data.deliveryDate instanceof Date;
  //   //       }
  //   //       return true;
  //   //     },
  //   //     {
  //   //       message: 'Select delivery date',
  //   //       path: ['deliveryDate'],
  //   //     }
  //   //   ),
  //   stepOneSchema.pick({ movingService: true, deliveryDate: true }),
  //   stepOneSchema.pick({ fromZip: true }),
  //   stepOneSchema.pick({ toZip: true }),
  //   stepOneSchema.pick({ size: true }),
  //   // stepOneSchema.pick({ age: true }),
  //   // stepOneSchema.pick({ address: true }),
  // ];

  // const stepTwoForm = useForm<StepTwoFormData>({
  //   resolver: zodResolver(stepTwoSchema),
  //   mode: 'onChange',
  //   reValidateMode: 'onChange',
  //   defaultValues: {
  //     size: '5',
  //     floorOrigin: '3',
  //     floorDestination: '6',
  //   },
  // });

  // const stepThreeForm = useForm<StepThreeFormData>({
  //   resolver: zodResolver(stepThreeSchema),
  //   mode: 'onChange',
  //   reValidateMode: 'onChange',
  //   defaultValues: {
  //     firstName: '',
  //     lastName: '',
  //     email: '',
  //     phone: '',
  //   },
  // });

  // const handleNext = async () => {
  //   const currentSchema = stepSchemas[currentStep];
  //   const currentFields = Object.keys(currentSchema.shape);

  //   // Validate current step only
  //   const isValid = await stepOneForm.trigger(
  //     currentFields as (keyof StepOneFormData)[],
  //     {
  //       shouldFocus: true,
  //     }
  //   );
  //   if (!isValid) return;

  //   // Optionally, you can parse the current step schema to catch superRefine issues
  //   const values = stepOneForm.getValues();
  //   const stepResult = currentSchema.safeParse(values);

  //   if (!stepResult.success) {
  //     const tree = z.treeifyError(stepResult.error);
  //     for (const key in tree.properties) {
  //       const messages = tree.properties[key]?.errors ?? [];
  //       if (messages.length) {
  //         stepOneForm.setError(key as keyof StepOneFormData, {
  //           type: 'manual',
  //           message: messages[0],
  //         });
  //       }
  //     }
  //     return;
  //   }

  //   // Move to next step dynamically
  //   const next = getNextStep(values);
  //   if (next) {
  //     setCurrentStep(next);
  //     setDirection(1);
  //   } else {
  //     console.log('✅ Done:', values);
  //   }
  // };

  const handleNext = async () => {
    const currentSchema = stepSchemas[currentStep];
    const currentFields = Object.keys(currentSchema.shape);

    const isValid = await stepOneForm.trigger(
      currentFields as (keyof StepOneFormData)[],
      {
        shouldFocus: true,
      }
    );

    if (!isValid) return;

    const values = stepOneForm.getValues();
    const next = getNextStep(values);

    if (next) {
      setCurrentStep(next);
      setDirection(1);
    } else {
      const parsedData = stepOneSchema.parse(values);
      // console.log('✅ Done:', parsedData);
      toast.custom(() => (
        <div className="bg-background border border-border rounded-lg p-4">
          <b>Form submitted</b>
          <pre className="text-xs whitespace-pre-wrap">
            {JSON.stringify(parsedData, null, 2)}
          </pre>
        </div>
      ));
    }
  };

  const handleBack = () => {
    const values = stepOneForm.getValues();
    const prev = getPreviousStep(values);

    if (prev) {
      setCurrentStep(prev);
      setDirection(-1); // for your animation logic (optional)
    }
  };

  // const handleSubmit = async () => {
  //   // Validate all steps before submission
  //   const [isStepOneValid, isStepTwoValid, isStepThreeValid] =
  //     await Promise.all([
  //       stepOneForm.trigger(),
  //       stepTwoForm.trigger(),
  //       stepThreeForm.trigger(),
  //     ]);

  //   if (!isStepOneValid || !isStepTwoValid || !isStepThreeValid) {
  //     toast.error('Please complete all steps', {
  //       description: 'Some required fields are missing or invalid.',
  //     });
  //     return;
  //   }

  //   const finalData = {
  //     ...stepOneForm.getValues(),
  //     ...stepTwoForm.getValues(),
  //     ...stepThreeForm.getValues(),
  //   };
  //   setCurrentStep(4);
  //   // console.log('Form submitted:', finalData);

  //   toast.custom(() => (
  //     <div className="bg-background border border-border rounded-lg p-4">
  //       <b>Form submitted</b>
  //       <pre className="text-xs whitespace-pre-wrap">
  //         {JSON.stringify(finalData, null, 2)}
  //       </pre>
  //     </div>
  //   ));
  // };

  const getCurrentForm = () => {
    switch (currentStep) {
      case 'movingDate':
        return <MovingDateStep form={stepOneForm} handleNext={handleNext} />;
      case 'movingService':
        return (
          <ServiceStep
            form={stepOneForm}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      case 'deliveryDate':
        return (
          <DeliveryDateStep
            form={stepOneForm}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      case 'fromZip':
        return (
          <FromZipStep
            form={stepOneForm}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      case 'toZip':
        return (
          <ToZipStep
            form={stepOneForm}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      case 'size':
        return (
          <MoveSizeStep
            form={stepOneForm}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      default:
        return null;
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 400 : -400,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -400 : 400,
      opacity: 0,
    }),
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-20">
      {/* Step Indicator */}
      {/* <StepIndicator
        currentStep={1}
        totalSteps={Object.keys(stepSchemas).length}
      /> */}
      {/* <div className="relative w-full h-full overflow-hidden"> */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          ref={animationRef}
          key={currentStep}
          variants={variants}
          custom={direction}
          initial={animationRef.current ? 'enter' : false}
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          // className="space-y-4"
        >
          {getCurrentForm()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
