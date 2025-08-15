import LeftSidebar from '@/components/LeftSidebar';
import MainSection from '@/components/MainSection';
import RightSidebar from '@/components/RightSidebar';

export default function Home() {
    return (
        <div className="page">
            <LeftSidebar />
            <MainSection title="Главная" />
            <RightSidebar />
        </div>
    );
}
