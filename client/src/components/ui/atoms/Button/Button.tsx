import Icon from '@/components/ui/atoms/Icon';
import classNames from 'classnames';
import { ButtonHTMLAttributes, forwardRef } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
    text: string;
    loading?: boolean;
    variant?: 'primary' | 'secondary';
    size?: 'small' | 'medium' | 'large';
    className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ text, loading, variant = 'primary', size = 'medium', className, ...props }, ref) => {
        const btnStyles = classNames(
            styles.btn,
            styles[`btn${variant.charAt(0).toUpperCase() + variant.slice(1)}`],
            styles[`btn${size.charAt(0).toUpperCase() + size.slice(1)}`],
            className
        );

        return (
            <button 
                ref={ref}
                className={btnStyles} 
                disabled={loading} 
                {...props}
            >
                {loading ? <Icon name="loader" /> : text}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;