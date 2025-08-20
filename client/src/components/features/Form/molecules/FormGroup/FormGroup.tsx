import styles from './FormGroup.module.css';

interface FormGroupProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
}

export default function FormGroup({ children, className, title }: FormGroupProps) {
    return (
        <fieldset className={`${styles.formGroup} ${className || ''}`}>
            {title && <legend className={styles.legend}>{title}</legend>}
            <div className={styles.fields}>
                {children}
            </div>
        </fieldset>
    );
}