import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Field, FieldError } from '@/components/ui/field';
import { ArrowRightIcon } from 'lucide-react';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { type StepOneFormData } from '../../schemas';

interface StepOneProps {
  form: UseFormReturn<StepOneFormData>;
  handleNext: () => void;
}

export function MovingDateStep({ form, handleNext }: StepOneProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>When's your move date?</CardTitle>
        <CardAction className="text-5xl">📅</CardAction>
      </CardHeader>
      <CardContent>
        <Controller
          name="movingDate"
          control={form.control}
          render={({ field: { onChange, ...field }, fieldState }) => (
            <Field>
              <Calendar
                mode="single"
                selected={field.value ?? undefined}
                onSelect={onChange}
                showOutsideDays={false}
                required
                disabled={{
                  before: new Date(),
                }}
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
            onClick={handleNext}
            size="lg"
            className="rounded-full flex-1"
          >
            Let's Go!
            <ArrowRightIcon />
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
