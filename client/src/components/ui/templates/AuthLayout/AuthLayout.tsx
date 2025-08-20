'use client';
import { LoginForm, RegisterForm } from '@/components/features/Form';
import Logo from '@/components/ui/atoms/Logo';
import Tabs, { Tab } from '@/components/ui/molecules/Tabs/index';
import Link from 'next/link';
import styles from './AuthLayout.module.css';

export default function AuthLayout() {
    const tabs: Tab[] = [
        {
            id: 'signIn',
            label: 'Логин',
            content: <LoginForm />,
        },
        {
            id: 'signUp',
            label: 'Регистрация',
            content: <RegisterForm />,
        },
    ];

    return (
        <main className={styles.main}>
            <section className={styles.auth}>
                <Link href="/" className={styles.logoLink}>
                    <Logo className={styles.authLogo} />
                </Link>

                <Tabs tabs={tabs} defaultActiveTab="signIn" className={styles.container} />
            </section>
        </main>
    );
}
