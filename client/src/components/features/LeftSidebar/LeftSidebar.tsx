import CharStats from "@/components/features/CharStats";
import Icon from "@/components/ui/atoms/Icon";
import Logo from '@/components/ui/atoms/Logo';
import Link from "next/link";
import styles from "./LeftSidebar.module.css";

export default function LeftSidebar() {
    return (
        <aside className={`${styles.leftSidebar} framePrimary`}>
            <header className={styles.sidebarHeader}>
                <Logo />
                <div className={styles.headerIcons}>
                    <Link href="/" className={styles.link}>
                        <Icon name="home" />
                    </Link>
                    <Link href="/" className={styles.link}>
                        <Icon name="comment" />
                    </Link>
                    <Link href="/profile" className={styles.link}>
                        <Icon name="user" />
                    </Link>
                    <Link href="/" className={styles.link}>
                        <Icon name="mail" />
                    </Link>
                    <Link href="/" className={styles.link}>
                        <Icon name="settings" />
                    </Link>
                </div>
            </header>
            <div className={styles.charInfo}>
                <CharStats />
            </div>
        </aside>
    );
}
