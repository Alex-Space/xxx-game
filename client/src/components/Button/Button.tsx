import Icon from '@/components/Icon';
import classNames from 'classnames';
import styles from './Button.module.css';

interface Props {
    text: string;
    loading?: boolean;
    onClick?: () => void;
}

export default function Button({ text, loading, onClick }: Props) {
    const btnStyles = classNames(styles.btn, styles.btnPrimary, {
        [styles.disabled]: loading
    });
    
    return (
        <button type="button" className={btnStyles} onClick={onClick} disabled={loading}>
            {loading ? <Icon name="loader" /> : text}
        </button>
    );
}
