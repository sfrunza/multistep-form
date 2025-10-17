import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Field } from '../ui/field';
import {
  stepOneSchema,
  stepThreeSchema,
  stepTwoSchema,
  type StepOneFormData,
  type StepThreeFormData,
  type StepTwoFormData,
} from './schemas';
import { StepIndicator } from './step-indicator';
import { StepOne } from './steps/step-one';
import { StepThree } from './steps/step-three';
import { StepTwo } from './steps/step-two';

export function MultistepForm() {
  const [currentStep, setCurrentStep] = useState(1);

  const stepLabels = ['Get a Quote', 'Move Details', 'Contact Info'];

  // Form instances for each step
  const stepOneForm = useForm<StepOneFormData>({
    resolver: zodResolver(stepOneSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      movingDate: null,
      deliveryDate: null,
      startTime: '',
      fromZip: '',
      toZip: '',
      movingService: '',
      packingService: '',
    },
  });

  const stepTwoForm = useForm<StepTwoFormData>({
    resolver: zodResolver(stepTwoSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      size: '5',
      floorOrigin: '3',
      floorDestination: '6',
    },
  });

  const stepThreeForm = useForm<StepThreeFormData>({
    resolver: zodResolver(stepThreeSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    },
  });

  const handleNext = async () => {
    let isValid = false;

    if (currentStep === 1) {
      isValid = await stepOneForm.trigger();
      if (isValid) {
        setCurrentStep(2);
      }
    } else if (currentStep === 2) {
      isValid = await stepTwoForm.trigger();
      if (isValid) {
        setCurrentStep(3);
      }
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async () => {
    // Validate all steps before submission
    const [isStepOneValid, isStepTwoValid, isStepThreeValid] =
      await Promise.all([
        stepOneForm.trigger(),
        stepTwoForm.trigger(),
        stepThreeForm.trigger(),
      ]);

    if (!isStepOneValid || !isStepTwoValid || !isStepThreeValid) {
      toast.error('Please complete all steps', {
        description: 'Some required fields are missing or invalid.',
      });
      return;
    }

    const finalData = {
      ...stepOneForm.getValues(),
      ...stepTwoForm.getValues(),
      ...stepThreeForm.getValues(),
    };
    // console.log('Form submitted:', finalData);

    toast.custom(() => (
      <div className="bg-background border border-border rounded-lg p-4">
        <b>Form submitted</b>
        <pre className="text-xs whitespace-pre-wrap">
          {JSON.stringify(finalData, null, 2)}
        </pre>
      </div>
    ));

    // toast.message('Quote Request Submitted! 🎉', {
    //   description: "We'll send your personalized quote to your email shortly.",
    // });
  };

  const getCurrentForm = () => {
    switch (currentStep) {
      case 1:
        return <StepOne form={stepOneForm} />;
      case 2:
        return <StepTwo form={stepTwoForm} />;
      case 3:
        return <StepThree form={stepThreeForm} />;
      default:
        return null;
    }
  };
  return (
    <div className="w-full max-w-lg mx-auto my-20">
      {/* Step Indicator */}
      <StepIndicator currentStep={currentStep} totalSteps={3} />
      <Card>
        <CardHeader className="sm:px-10">
          <CardTitle className="text-2xl font-bold">
            {stepLabels[currentStep - 1]}
          </CardTitle>
        </CardHeader>
        {/* Form Content */}
        <CardContent className="sm:px-10">{getCurrentForm()}</CardContent>

        {/* Navigation */}
        <CardFooter className="mt-10 sm:px-10">
          <Field orientation="horizontal" className="[&>*]:flex-grow">
            {currentStep > 1 && (
              <Button
                size="lg"
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 1}
                className="rounded-full"
              >
                Back
              </Button>
            )}

            {currentStep < 3 ? (
              <Button onClick={handleNext} size="lg" className="rounded-full">
                Continue
              </Button>
            ) : (
              <Button onClick={handleSubmit} size="lg" className="rounded-full">
                Submit
              </Button>
            )}
          </Field>
        </CardFooter>
      </Card>
    </div>
  );
}
