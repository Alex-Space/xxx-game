import Image from "next/image";
import Link from "next/link";
import CharStats from "../CharStats";
import Icon from "../Icon";
import styles from "./LeftSidebar.module.css";

export default function LeftSidebar() {
    return (
        <aside className={`${styles.leftSidebar} framePrimary`}>
            <header className={styles.sidebarHeader}>
                <Image className={styles.logo} src="/logo.svg" alt="Site logo" width={100} height={60} priority />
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
