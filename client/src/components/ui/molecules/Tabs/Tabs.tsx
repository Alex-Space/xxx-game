'use client';
import classNames from 'classnames';
import { ReactNode, useState } from 'react';
import styles from './Tabs.module.css';

export interface Tab {
    id: string;
    label: string;
    content: ReactNode;
}

interface TabsProps {
    tabs: Tab[];
    defaultActiveTab?: string;
    className?: string;
    onTabChange?: (tabId: string) => void;
}

export default function Tabs({ tabs, defaultActiveTab, className, onTabChange }: TabsProps) {
    const [activeTab, setActiveTab] = useState<string>(defaultActiveTab || tabs[0]?.id || '');
    const tabStyles = classNames(className, styles.tabsContainer);

    const handleTabClick = (tabId: string) => {
        setActiveTab(tabId);
        onTabChange?.(tabId);
    };

    const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content;

    return (
        <div className={tabStyles}>
            <div className={styles.tabsHeader}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`${styles.tabButton} ${activeTab === tab.id ? styles.tabButtonActive : ''}`}
                        onClick={() => handleTabClick(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className={styles.tabsContent}>{activeTabContent}</div>
        </div>
    );
}