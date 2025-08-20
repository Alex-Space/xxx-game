import { LabelHTMLAttributes } from 'react';
import styles from './Label.module.css';

interface LabelProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'className'> {
    error?: boolean;
    className?: string;
}

export default function Label({ error, className, children, ...props }: LabelProps) {
    return (
        <label 
            className={`${styles.label} ${error ? styles.error : ''} ${className || ''}`}
            {...props}
        >
            {children}
        </label>
    );
}