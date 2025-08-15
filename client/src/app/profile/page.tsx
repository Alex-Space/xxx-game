import LeftSidebar from '@/components/LeftSidebar';
import MainSection from '@/components/MainSection';
import ProfileSettings from '@/components/ProfileSettings';
import RightSidebar from '@/components/RightSidebar';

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
