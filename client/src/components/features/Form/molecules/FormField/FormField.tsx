import classNames from 'classnames';
import { forwardRef } from 'react';
import { ErrorMessage, Input, Label } from '../../atoms';
import styles from './FormField.module.css';

interface FormFieldProps {
    id: string;
    label: string;
    type?: string;
    placeholder?: string;
    error?: string;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
    ({ id, label, type = 'text', placeholder, error, required, disabled, className, ...props }, ref) => {
        const hasError = Boolean(error);
        const formFieldClasses = classNames(styles.formField, className ? className : '', error ? styles.error : '')

        return (
            <div className={formFieldClasses}>
                <Input
                    ref={ref}
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    error={hasError}
                    aria-invalid={hasError ? 'true' : 'false'}
                    aria-describedby={error ? `${id}-error` : undefined}
                    {...props}
                />
                <Label htmlFor={id} error={hasError}>
                    {label}
                </Label>
                {error && <ErrorMessage id={`${id}-error`}>{error}</ErrorMessage>}
            </div>
        );
    }
);

FormField.displayName = 'FormField';

export default FormField;