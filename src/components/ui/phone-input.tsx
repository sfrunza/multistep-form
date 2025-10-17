import { COUNTRY, formatPhone } from '@/lib/utils';
import { Input } from './input';
import { AsYouType } from 'libphonenumber-js';

function PhoneInput({
  className,
  value,
  onValueChange,
  ...props
}: React.ComponentProps<'input'> & {
  onValueChange: (value: string) => void;
}) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const formatted = new AsYouType(COUNTRY).input(inputValue);
    const formattedValue = formatted.replace(/[\s\-\(\)]/g, ''); //replace all spaces and dashes and parentheses
    onValueChange(formattedValue);
  };
  return (
    <Input
      {...props}
      value={formatPhone(value as string)}
      type="tel"
      autoComplete="tel"
      inputMode="numeric"
      pattern="[0-9]*"
      title="Please enter your phone number"
      maxLength={14}
      className={className}
      onChange={handleChange}
    />
  );
}

export { PhoneInput };
