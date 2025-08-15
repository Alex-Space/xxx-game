import styles from './RightSidebar.module.css';

export default function RightSidebar() {
    return (
        <aside className={`${styles.rightSidebar} framePrimary`}>
            <div className={styles.rightSidebarContent}>
                <h2 className={styles.rightSidebarTitle}>Чат</h2>
            </div>
        </aside>
    );
}
