import Slider from '../components/Slider';
import ProfilePage from '../../pages/User/ProfilePage';

import { useSelector } from 'react-redux';

function ProfileLayout() {
    const user = useSelector((state) => state.user?.infoUser || {});

    return (
        <div className="h-[100dvh] overflow-hidden bg-white/80 text-gray-900 dark:bg-[#0f1117] dark:text-white">
            <div className="h-full w-full">
                <div className="grid h-full grid-cols-12 gap-4 md:gap-5 lg:gap-8">
                    <aside className="hidden h-full overflow-hidden md:col-span-4 md:block lg:col-span-3">
                        <div className="h-full bg-white/80 shadow-sm backdrop-blur-xl dark:bg-[#181b22]/80">
                            <div className="h-full w-[285px] px-3">
                                <Slider user={user} />
                            </div>
                        </div>
                    </aside>

                    <main
                        id="profile-scroll-container"
                        className="col-span-12 h-full overflow-y-auto overscroll-contain pb-24 md:col-span-8 lg:col-span-9 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                    >
                        <div className="mx-auto w-full max-w-5xl px-4">
                            <ProfilePage />
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default ProfileLayout;
