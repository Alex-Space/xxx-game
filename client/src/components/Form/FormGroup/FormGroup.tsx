import styles from './FormGroup.module.css';
interface Props {
    id: string;
    label: string;
    placeholder: string;
    type?: string;
}

export function FormGroup({ id, label, placeholder, type = "text" }: Props) {
    return (
        <div className={styles.formGroup}>
            <input type={type} className={styles.formControl} id={id} placeholder={placeholder} />
            <label htmlFor={id}>{label}</label>
        </div>
    );
}
