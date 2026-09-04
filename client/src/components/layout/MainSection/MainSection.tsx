import CityMap from '@/components/features/CityMap/CityMap';
import styles from './MainSection.module.css';

interface MainSectionProps {
    title: string;
    children?: React.ReactNode;
}

export default function MainSection({ title, children }: MainSectionProps) {
    return (
        <main className={styles.main}>
            <header className={`${styles.header} framePrimary`}>
                <h1 className={styles.headerTitle}>{title}</h1>
            </header>
            <section className={styles.content}>
                <h2 className={styles.contentTitle}>{children}</h2>
                <CityMap />
            </section>
            <footer className={`${styles.footer} framePrimary`}>Footer</footer>
        </main>
    );
}
