import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldTitle,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { MOVING_SERVICES, PACKING_SERVICES } from '../constants';
import { type StepOneFormData } from '../schemas';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface StepOneProps {
  form: UseFormReturn<StepOneFormData>;
}

const serviceIdsWithDeliveryDate = ['4'];

export function StepOne({ form }: StepOneProps) {
  const [isMovingDateOpen, setIsMovingDateOpen] = useState(false);
  const [isDeliveryDateOpen, setIsDeliveryDateOpen] = useState(false);

  const refs = {
    movingDate: useRef<HTMLInputElement>(null),
    startTime: useRef<HTMLInputElement>(null),
    fromZip: useRef<HTMLInputElement>(null),
    toZip: useRef<HTMLInputElement>(null),
    movingService: useRef<HTMLInputElement>(null),
    packingService: useRef<HTMLInputElement>(null),
  };

  // moving service ids that require delivery date
  const showDeliveryDate = useMemo(() => {
    return serviceIdsWithDeliveryDate.includes(form.watch('movingService'));
  }, [form.watch('movingService')]);

  useEffect(() => {
    const firstErrorField = Object.keys(
      form.formState.errors
    )[0] as keyof typeof refs;
    if (firstErrorField && refs[firstErrorField]?.current) {
      refs[firstErrorField].current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      refs[firstErrorField].current.focus();
    }
  }, [form.formState.errors]);

  return (
    <FieldGroup>
      <FieldSet>
        <FieldGroup className="grid md:grid-cols-2">
          <Controller
            name="movingDate"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} ref={refs.movingDate}>
                <FieldLabel htmlFor={field.name}>Moving date</FieldLabel>
                <Popover
                  open={isMovingDateOpen}
                  onOpenChange={setIsMovingDateOpen}
                >
                  <PopoverTrigger asChild>
                    <Button
                      id={field.name}
                      variant="outline"
                      className={cn(
                        'pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                      aria-invalid={fieldState.invalid}
                    >
                      {field.value ? (
                        format(field.value, 'MMM d, yyyy')
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value ?? new Date()}
                      onSelect={(date) => {
                        field.onChange(date);
                        setIsMovingDateOpen(false);
                      }}
                      captionLayout="dropdown"
                      showOutsideDays={false}
                      required
                    />
                  </PopoverContent>
                </Popover>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="startTime"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} ref={refs.startTime}>
                <FieldLabel htmlFor={field.name}>Start time</FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={(val) => {
                    field.onChange(val);
                  }}
                >
                  <SelectTrigger
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="anytime">anytime</SelectItem>
                    <SelectItem value="morning">morning</SelectItem>
                    <SelectItem value="noon">noon</SelectItem>
                    <SelectItem value="afternoon">afternoon</SelectItem>
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>
      <FieldSet>
        <FieldGroup className="grid md:grid-cols-2">
          <Controller
            name="fromZip"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} ref={refs.fromZip}>
                <FieldLabel htmlFor={field.name}>From zip</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  placeholder="12345"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={5}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="toZip"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} ref={refs.toZip}>
                <FieldLabel htmlFor={field.name}>To zip</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  placeholder="12345"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={5}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>
      <FieldSet>
        <FieldGroup ref={refs.movingService}>
          <Controller
            name="movingService"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Moving service</FieldLabel>
                <RadioGroup
                  id={field.name}
                  name={field.name}
                  value={field.value}
                  onValueChange={(val) => {
                    field.onChange(val);
                  }}
                  className="grid grid-cols-2"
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
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          {showDeliveryDate && (
            <Controller
              name="deliveryDate"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Delivery date</FieldLabel>
                  <Popover
                    open={isDeliveryDateOpen}
                    onOpenChange={setIsDeliveryDateOpen}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        id={field.name}
                        variant="outline"
                        className={cn(
                          'pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                        aria-invalid={fieldState.invalid}
                      >
                        {field.value ? (
                          format(field.value, 'MMM d, yyyy')
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value ?? new Date()}
                        onSelect={(date) => {
                          field.onChange(date);
                          setIsDeliveryDateOpen(false);
                        }}
                        disabled={(date) =>
                          date <
                          new Date(form.watch('movingDate') ?? new Date())
                        }
                        captionLayout="dropdown"
                        showOutsideDays={false}
                        required
                      />
                    </PopoverContent>
                  </Popover>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          )}
        </FieldGroup>
      </FieldSet>
      <FieldSet>
        <FieldGroup ref={refs.packingService}>
          <Controller
            name="packingService"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  Do you need packing help?
                </FieldLabel>
                <RadioGroup
                  id={field.name}
                  name={field.name}
                  value={field.value}
                  onValueChange={(val) => {
                    field.onChange(val);
                  }}
                  className="grid grid-cols-2"
                >
                  {PACKING_SERVICES.map((packing, i) => {
                    const labelId = `packing-${i}`;
                    return (
                      <RadioGroupField
                        key={labelId}
                        labelId={labelId}
                        label={packing.name}
                        value={packing.id.toString()}
                      />
                    );
                  })}
                </RadioGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
                <FieldDescription>
                  Packing services are based on a same hourly rates. Packing
                  materials charges will be applied upon usage.
                </FieldDescription>
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>
    </FieldGroup>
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
