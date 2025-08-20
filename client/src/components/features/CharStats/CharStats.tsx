import Image from "next/image";
import styles from "./CharStats.module.css";

export default function CharStats() {
    return (
        <div className={styles.CharSidebarInfo}>
            <div className={styles.charFaceContainer}>
                <span className={styles.charName}>Ник персонажа</span>
                <Image
                    className={styles.charFace}
                    src="/images/warrior.jpg"
                    alt="Character face"
                    width={150}
                    height={150}
                    priority
                />
                <div className={styles.charLevelContainer}>
                    <span className={styles.charLevel}>12</span>
                    <span className={styles.charLevelText}>ур.</span>
                </div>
            </div>

            <div className={styles.charStats}>
                <div className={styles.charStat}>
                    <div className={styles.healthBarContainer}>
                        <progress
                            title="Очки здоровья"
                            className={styles.healthProgress}
                            value="568"
                            max="789"
                        ></progress>
                        <span className={styles.healthText}>568 / 789</span>
                    </div>
                    <div className={styles.expBarContainer}>
                        <progress title="Очки опыта" className={styles.expProgress} value="15" max="123"></progress>
                        <span className={styles.expText}>15 / 123</span>
                    </div>
                </div>
            </div>
        </div>
    );
}