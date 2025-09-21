import React from 'react';
import { NumberField } from '@base-ui-components/react/number-field';

export type NumberProps = {
  label: string,
  default?: number,
  min?: number,
  max?: number,
  onChange: (val: number | null, e: NumberField.Root.ChangeEventDetails) => void;
}

export default function NumberInput(props : NumberProps) {
  const id = React.useId();
  return (
    <NumberField.Root id={id} defaultValue={props.default} min={props.min} max={props.max} onValueChange={(val, e) => {
      props.onChange(val, e);
    }}>
      <NumberField.ScrubArea>
        <label htmlFor={id}>
          {props.label}
        </label>
        
      </NumberField.ScrubArea>

      <NumberField.Group>
        <NumberField.Decrement>
          -
        </NumberField.Decrement>
        <NumberField.Input/>
        <NumberField.Increment>
          +
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}