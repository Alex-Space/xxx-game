import Tabs, { Tab } from '@/components/ui/molecules/Tabs';
import { ProfileForm } from '../Form';
import styles from './ProfileSettings.module.css';

export default function ProfileSettings() {
    const tabs: Tab[] = [
        {
            id: 'security',
            label: 'Безопасность',
            content: (
                <div className={`${styles.tabContent} framePrimary`}>
                    <h3>Настройки безопасности</h3>
                    <p>Здесь будут настройки безопасности</p>
                </div>
            )
        },
        {
            id: 'profile',
            label: 'Профиль',
            content: (
                <div className={`${styles.tabContent} framePrimary`}>
                    <h3>Информация профиля</h3>
                    <p>Здесь будет информация о профиле пользователя</p>
                </div>
            )
        },
        {
            id: 'settings',
            label: 'Настройки',
            content: <ProfileForm />
        }
    ];

    return <Tabs tabs={tabs} defaultActiveTab="security" />;
}
