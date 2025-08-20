import { forwardRef, InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
    error?: boolean;
    className?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ error, className, ...props }, ref) => {
        return (
            <input 
                ref={ref}
                className={`${styles.input} ${error ? styles.error : ''} ${className || ''}`}
                {...props}
            />
        );
    }
);

Input.displayName = 'Input';

export default Input;