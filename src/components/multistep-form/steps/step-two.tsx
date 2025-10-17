import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from '@/components/ui/field';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { InfoIcon } from 'lucide-react';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { type StepTwoFormData } from '../schemas';
import { FLOORS, MOVE_SIZES } from '../constants';

interface StepTwoProps {
  form: UseFormReturn<StepTwoFormData>;
}
export function StepTwo({ form }: StepTwoProps) {
  return (
    <FieldGroup>
      <FieldSet>
        <FieldGroup>
          <Controller
            name="size"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Move size</FieldLabel>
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
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    {MOVE_SIZES.map((size) => (
                      <SelectItem key={size.id} value={size.id.toString()}>
                        {size.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="floorOrigin"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Select your floor (origin)</FieldLabel>
                <RadioGroup
                  id={field.name}
                  name={field.name}
                  value={field.value}
                  onValueChange={(val) => {
                    field.onChange(val);
                  }}
                  className="flex flex-wrap"
                >
                  {FLOORS.map((floor, i) => {
                    const labelId = `o-${i}`;
                    return (
                      <FloorItem
                        key={labelId}
                        labelId={labelId}
                        label={floor.formName}
                        value={floor.id.toString()}
                      />
                    );
                  })}
                </RadioGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
                <SelectedFloorInfo value={form.watch('floorOrigin')} />
              </Field>
            )}
          />
          <FieldSeparator />
          <Controller
            name="floorDestination"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Select your floor (destination)</FieldLabel>
                <RadioGroup
                  id={field.name}
                  name={field.name}
                  value={field.value}
                  onValueChange={(val) => {
                    field.onChange(val);
                  }}
                  className="flex flex-wrap"
                >
                  {FLOORS.map((floor, i) => {
                    const labelId = `d-${i}`;
                    return (
                      <FloorItem
                        key={labelId}
                        labelId={labelId}
                        label={floor.formName}
                        value={floor.id.toString()}
                      />
                    );
                  })}
                </RadioGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
                <SelectedFloorInfo value={form.watch('floorDestination')} />
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>
    </FieldGroup>
  );
}

function SelectedFloorInfo({ value }: { value: string }) {
  if (!value) return null;
  return (
    <FieldDescription className="flex items-center gap-2 text-primary">
      <InfoIcon className="size-4" />
      {value === 'private house' && 'Private House/Townhouse'}
      {value === 'elevator' && 'Building has an Elevator'}
      {!isNaN(Number(value)) &&
        !isNaN(parseFloat(value)) &&
        `Apartment is on the ${value} floor`}
    </FieldDescription>
  );
}

function FloorItem({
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
      className="has-[>[data-slot=field]]:w-auto has-[>[data-slot=field]]:rounded-xl flex-grow hover:scale-105 transition-all"
    >
      <Field orientation="horizontal">
        <FieldContent className="items-center">
          <FieldTitle className="group-data-[invalid=true]/field:text-foreground">
            {label}
          </FieldTitle>
        </FieldContent>
        <RadioGroupItem value={value} id={labelId} />
      </Field>
    </FieldLabel>
  );
}
