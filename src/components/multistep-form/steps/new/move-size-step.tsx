import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldTitle,
} from '@/components/ui/field';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { MOVE_SIZES } from '../../constants';
import { type StepOneFormData } from '../../schemas';
import { Button } from '@/components/ui/button';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';

interface MoveSizeStep {
  form: UseFormReturn<StepOneFormData>;
  handleNext: () => void;
  handleBack: () => void;
}

export function MoveSizeStep({ form, handleNext, handleBack }: MoveSizeStep) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>About how big is your move?</CardTitle>
        <CardDescription>For interstate moves</CardDescription>
        <CardAction className="text-5xl">📏</CardAction>
      </CardHeader>
      <CardContent>
        <Controller
          name="size"
          control={form.control}
          render={({ field: { onChange, ...field }, fieldState }) => (
            <Field>
              <RadioGroup
                {...field}
                value={field.value}
                onValueChange={onChange}
                className="grid sm:grid-cols-2"
              >
                {MOVE_SIZES.map((size, i) => {
                  const labelId = `size-${i}`;
                  return (
                    <RadioGroupField
                      key={labelId}
                      labelId={labelId}
                      label={size.name}
                      value={size.id.toString()}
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
