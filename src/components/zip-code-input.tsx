import { DeleteIcon, XIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface ZipCodeInputProps extends React.ComponentProps<'input'> {
  value: string;
  onValueChange: (val: string) => void;
  onContinue: () => void;
}

export function ZipCodeInput({
  value,
  onValueChange,
  onContinue,
  ...props
}: ZipCodeInputProps) {
  const handleKeyClick = (key: string) => {
    console.log('key', typeof key);
    if (key === 'clear') {
      onValueChange('');
    }
    if (key === 'back') {
      const v = value.slice(0, -1);
      onValueChange(v);
    }
    if (value.length >= 5) return; // limit 5 digits

    if (!isNaN(Number(key))) {
      const v = value + key;
      onValueChange(v);
    }
  };

  const numberPad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

  return (
    <div>
      <div>
        <Input
          {...props}
          type="text"
          value={value}
          readOnly
          className="h-12 mb-4"
        />

        {/* Number pad */}
        <div className="grid grid-cols-3 gap-3 mb-3">
          {numberPad.slice(0, 9).map((num) => (
            <Button
              variant="secondary"
              className="h-12 shadow-sm"
              key={num}
              onClick={() => handleKeyClick(num)}
            >
              {num}
            </Button>
          ))}
          <Button
            variant="outline"
            className="h-12 shadow-sm"
            onClick={() => handleKeyClick('clear')}
          >
            <XIcon size={18} />
            Clear
          </Button>
          <Button
            onClick={() => handleKeyClick('0')}
            variant="secondary"
            className="h-12 shadow-sm"
          >
            0
          </Button>
          <Button
            variant="outline"
            className="h-12 shadow-sm"
            onClick={() => handleKeyClick('back')}
          >
            <DeleteIcon size={18} />
            Back
          </Button>
        </div>

        <Button
          disabled={value.length !== 5}
          className="h-12 shadow-sm w-full"
          onClick={() => {
            onContinue();
          }}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
