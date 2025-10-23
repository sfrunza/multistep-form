import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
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
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { type StepOneFormData } from '../../schemas';

interface DeliveryDateProps {
  form: UseFormReturn<StepOneFormData>;
  handleNext: () => void;
  handleBack: () => void;
}

export function DeliveryDateStep({
  form,
  handleNext,
  handleBack,
}: DeliveryDateProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>When's your delivery date?</CardTitle>
        <CardDescription>Select a date</CardDescription>
        <CardAction className="text-5xl">📅</CardAction>
      </CardHeader>
      <CardContent>
        <Controller
          name="deliveryDate"
          control={form.control}
          render={({ field: { onChange, ...field }, fieldState }) => (
            <Field>
              <Calendar
                mode="single"
                selected={field.value ?? undefined}
                // month={form.watch('movingDate') ?? undefined}
                // month={new Date(form.watch('movingDate'))}
                defaultMonth={form.watch('movingDate') ?? undefined}
                onSelect={onChange}
                disabled={(date) =>
                  date <= new Date(form.watch('movingDate') ?? new Date())
                }
                showOutsideDays={false}
                required
                className="rounded-2xl p-6 mx-auto max-w-sm"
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
