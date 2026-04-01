import Header from '../components/Header';
import Slider from '../components/Slider';
import ProfilePage from '../../pages/User/ProfilePage';

function ProfileLayout() {
    return (
        <div className="min-h-screen bg-[#fafafa]">
            {/* <Header /> */}

            <div className="flex">
                <div className="hidden md:block w-[260px]">
                    <Slider />
                </div>

                <div className="flex-1 flex justify-center">
                    <div className="w-full max-w-5xl px-4">
                        <ProfilePage />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProfileLayout;
