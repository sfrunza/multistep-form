import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldTitle,
} from '@/components/ui/field';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { MOVING_SERVICES } from '../../constants';
import { type StepOneFormData } from '../../schemas';

interface StepOneProps {
  form: UseFormReturn<StepOneFormData>;
  handleNext: () => void;
  handleBack: () => void;
}

export function ServiceStep({ form, handleNext, handleBack }: StepOneProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>What services do you need?</CardTitle>
        <CardDescription>For interstate moves</CardDescription>
        <CardAction className="text-5xl">🛠️</CardAction>
      </CardHeader>
      <CardContent>
        <Controller
          name="movingService"
          control={form.control}
          render={({ field: { onChange, ...field }, fieldState }) => (
            <Field>
              <RadioGroup
                {...field}
                id={field.name}
                onValueChange={onChange}
                className="grid sm:grid-cols-2"
              >
                {MOVING_SERVICES.map((service, i) => {
                  const labelId = `service-${i}`;
                  return (
                    <RadioGroupField
                      key={labelId}
                      labelId={labelId}
                      label={service.name}
                      value={service.id.toString()}
                    />
                  );
                })}
              </RadioGroup>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal" className="">
          <Button
            size="lg"
            variant="outline"
            onClick={handleBack}
            className="rounded-full"
          >
            <ArrowLeftIcon />
            Back
          </Button>
          <Button
            onClick={handleNext}
            size="lg"
            className="rounded-full flex-1"
          >
            Continue
            <ArrowRightIcon />
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}

function RadioGroupField({
  labelId,
  label,
  value,
}: {
  labelId: string;
  label: string;
  value: string;
}) {
  return (
    <FieldLabel
      htmlFor={labelId}
      key={labelId}
      // className="has-[>[data-slot=field]]:w-auto has-[>[data-slot=field]]:rounded-xl flex-grow hover:scale-105 transition-all"
    >
      <Field orientation="horizontal">
        <FieldContent
        // className="items-center"
        >
          <FieldTitle
          // className="group-data-[invalid=true]/field:text-foreground"
          >
            {label}
          </FieldTitle>
          <FieldDescription>some desctiprion</FieldDescription>
        </FieldContent>
        <RadioGroupItem value={value} id={labelId} />
      </Field>
    </FieldLabel>
  );
}
