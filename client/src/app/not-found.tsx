import { Icon } from "@/components/ui";
import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import styles from './not-found.module.css';

export default function NotFound() {
    const classes404 = classNames(styles.main, 'framePrimary');
    return (
        <section className={styles.notFound}>
            <Image src="/images/404not-found4.webp" alt="404" width={400} height={400} />
            <main className={classes404}>
                <h1>404</h1>
                <h2>Страница не найдена</h2>
                <p>Извините, мы не можем найти страницу, которую вы ищете.</p>
                <Link href="/" className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600">
                    <Icon name="forward" />
                    Вернуться на главную
                </Link>
            </main>
        </section>
    );
}

export const metadata = {
    title: '404 - Страница не найдена',
};
