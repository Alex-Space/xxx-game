import classNames from 'classnames';
import Image from 'next/image';
import styles from './Logo.module.css';

interface LogoProps {
    size?: 'small' | 'medium' | 'large';
    className?: string;
}

export default function Logo({ size = 'medium', className }: LogoProps) {
    const logoStyles = classNames(
        styles.logo,
        styles[size],
        className
    );
    
    const dimensions = {
        small: { width: 60, height: 36 },
        medium: { width: 100, height: 60 },
        large: { width: 140, height: 84 }
    };
    
    return (
        <Image 
            className={logoStyles} 
            src="/logo.svg" 
            alt="Site logo" 
            width={dimensions[size].width}
            height={dimensions[size].height}
            priority 
        />
    );
}