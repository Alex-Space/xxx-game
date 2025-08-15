'use client';
import { useState } from 'react';
import Form from '../Form';
import styles from './ProfileSettings.module.css';

type TabType = 'settings' | 'profile' | 'security';

export default function ProfileSettings() {
    const [activeTab, setActiveTab] = useState<TabType>('security');
    

    const tabs = [
        { id: 'security' as TabType, label: 'Безопасность' },
        { id: 'profile' as TabType, label: 'Профиль' },
        { id: 'settings' as TabType, label: 'Настройки' },
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'settings':
                return (
                    <Form />
                );
            case 'profile':
                return (
                    <div className={`${styles.tabContent} framePrimary`}>
                        <h3>Информация профиля</h3>
                        <p>Здесь будет информация о профиле пользователя</p>
                    </div>
                );
            case 'security':
                return (
                    <div className={`${styles.tabContent} framePrimary`}>
                        <h3>Настройки безопасности</h3>
                        <p>Здесь будут настройки безопасности</p>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className={styles.tabsContainer}>
            <div className={styles.tabsHeader}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`${styles.tabButton} ${activeTab === tab.id ? styles.tabButtonActive : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className={styles.tabsContent}>{renderTabContent()}</div>
        </div>
    );
}
