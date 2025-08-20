import styles from './FormLayout.module.css';

interface FormLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function FormLayout({ children, title, subtitle, className }: FormLayoutProps) {
  return (
    <div className={`${styles.formLayout} ${className || ''}`}>
      {(title || subtitle) && (
        <div className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      )}
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}