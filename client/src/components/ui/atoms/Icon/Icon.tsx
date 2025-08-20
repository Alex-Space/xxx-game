import { SVGProps } from 'react';
import styles from './Icon.module.css';

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'className'> {
    name: string;
    size?: 'small' | 'medium' | 'large';
    className?: string;
}

export default function Icon({ name, size = 'medium', className, ...props }: IconProps) {
    return (
        <svg 
            className={`${styles.icon} ${styles[size]} ${className || ''}`}
            {...props}
        >
            <use href={`#icon-${name}`} />
        </svg>
    );
}