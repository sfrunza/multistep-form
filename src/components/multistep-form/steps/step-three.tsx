import { Checkbox } from '@/components/ui/checkbox';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from '@/components/ui/field';
import { PhoneInput } from '@/components/ui/phone-input';
import { CircleUserIcon, MailIcon, PhoneIcon } from 'lucide-react';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { Input } from '../../ui/input';
import { type StepThreeFormData } from '../schemas';

interface StepThreeProps {
  form: UseFormReturn<StepThreeFormData>;
}

export function StepThree({ form }: StepThreeProps) {
  return (
    <FieldGroup>
      <FieldSet>
        <FieldGroup>
          <Controller
            name="firstName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>First name</FieldLabel>
                <div className="relative">
                  <CircleUserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="E.g. John"
                    autoComplete="given-name"
                    className="pl-10"
                    aria-invalid={fieldState.invalid}
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="lastName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Last name</FieldLabel>
                <div className="relative">
                  <CircleUserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="E.g. Doe"
                    autoComplete="family-name"
                    className="pl-10"
                    aria-invalid={fieldState.invalid}
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <div className="relative">
                  <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="E.g. sample@email.com"
                    autoComplete="email"
                    className="pl-10"
                    aria-invalid={fieldState.invalid}
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
                <div className="relative">
                  <PhoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <PhoneInput
                    {...field}
                    id={field.name}
                    onValueChange={field.onChange}
                    placeholder="E.g. (000) 000-0000"
                    className="pl-10"
                    aria-invalid={fieldState.invalid}
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="acceptTerms"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="items-baseline"
              >
                <FieldLabel className="flex items-start gap-3 rounded-lg border p-3">
                  <Checkbox
                    id={field.name}
                    checked={!!field.value}
                    onCheckedChange={field.onChange}
                    aria-invalid={fieldState.invalid}
                  />
                  <div className="grid gap-1.5 font-normal">
                    <p className="text-sm leading-none font-medium">
                      Accept terms and conditions
                    </p>
                    <p className="text-xs text-foreground">
                      By checking this box, you agree to receive <b>SMS</b>{' '}
                      messages SMS messages related to{' '}
                      <b>
                        Delivery notifications, Accounts notifications, Move
                        details, arrival time updates, General questions,
                        Promotional offers, discounts and Announcements.{' '}
                      </b>{' '}
                      You may reply STOP to opt-out at any time. Reply HELP to
                      +1 (234) 323-3452 for assistance. Messages and data rates
                      may apply. Message frequency will vary. Learn more on our{' '}
                      <a href="#" className="underline text-blue-600">
                        Privacy Policy
                      </a>{' '}
                      page and{' '}
                      <a href="#" className="underline text-blue-600">
                        Terms & Conditions
                      </a>
                      .
                    </p>
                  </div>
                </FieldLabel>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>
    </FieldGroup>
  );
}
