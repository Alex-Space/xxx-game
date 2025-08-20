import LeftSidebar from '@/components/features/LeftSidebar';
import ProfileSettings from '@/components/features/ProfileSettings';
import RightSidebar from '@/components/features/RightSidebar';
import MainSection from '@/components/layout/MainSection';

export default function Home() {
    return (
        <div className="page">
            <LeftSidebar />
            <MainSection title="Профиль">
                <ProfileSettings />
            </MainSection>
            <RightSidebar />
        </div>
    );
}
