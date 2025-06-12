import { ChangeEvent, InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const { style, ...rest } = props;

  return (
    <input
      ref={ref}
      type="text"
      {...rest}
      style={{
        width: '100%',
        backgroundColor: 'transparent',
        boxShadow: `0 0 0 2px var(--tgui--outline)`,
        color: 'var(--tgui--text_color, #000000)',
        border: 'none',
        borderRadius: '14px',
        fontSize: '16px',
        outline: 'none',
        boxSizing: 'border-box',
        padding: '12px 16px',
        ...style
      }}
    />
  );
});

Input.displayName = 'Input'; 