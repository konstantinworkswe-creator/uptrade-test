import { forwardRef, useEffect, useRef } from 'react';
import { TextInput as MantineTextInput, type TextInputProps } from '@mantine/core';
import { cn } from '../../lib';
import styles from './TextInput.module.css';

interface CustomTextInputProps extends TextInputProps {
  className?: string;
  preserveFocus?: boolean;
}

export const TextInput = forwardRef<HTMLInputElement, CustomTextInputProps>(
  ({ className, preserveFocus = false, onChange, ...props }, ref) => {
    const internalRef = useRef<HTMLInputElement>(null);
    const inputRef = (ref as React.RefObject<HTMLInputElement>) || internalRef;

    useEffect(() => {
      if (preserveFocus && inputRef.current) {
        const input = inputRef.current;
        const timeoutId = setTimeout(() => {
          if (document.activeElement !== input) {
            input.focus();
          }
        }, 0);
        
        return () => clearTimeout(timeoutId);
      }
    }, [preserveFocus, inputRef]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(event);
      
      if (preserveFocus) {
        setTimeout(() => {
          if (inputRef.current && document.activeElement !== inputRef.current) {
            inputRef.current.focus();
          }
        }, 0);
      }
    };

    return (
      <MantineTextInput
        ref={inputRef}
        className={cn(styles.textInput, className)}
        onChange={handleChange}
        {...props}
      />
    );
  }
);
