import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
    id?: string;
    children: React.ReactNode;
    className?: string;
}

export default function ErrorMessage({ id, children, className }: ErrorMessageProps) {
    return (
        <span 
            id={id} 
            className={`${styles.errorMessage} ${className || ''}`} 
            role="alert"
        >
            {children}
        </span>
    );
}