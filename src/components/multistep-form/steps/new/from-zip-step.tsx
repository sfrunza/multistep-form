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
import { Field, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { type StepOneFormData } from '../../schemas';

interface FromZipStepProps {
  form: UseFormReturn<StepOneFormData>;
  handleNext: () => void;
  handleBack: () => void;
}

export function FromZipStep({
  form,
  handleNext,
  handleBack,
}: FromZipStepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Where are you moving from?</CardTitle>
        <CardDescription>Provide Zip</CardDescription>
        <CardAction className="text-5xl">📍</CardAction>
      </CardHeader>
      <CardContent>
        <Controller
          name="fromZip"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <Input
                {...field}
                id={field.name}
                placeholder="E.g. 02115"
                autoComplete="postal-code"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={5}
                className="h-14"
                aria-invalid={fieldState.invalid}
              />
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
