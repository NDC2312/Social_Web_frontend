import { useSelector } from 'react-redux';
import Slider from '../components/Slider/Slider';

function MessengerLayout({ children }) {
    const user = useSelector((state) => state.user?.infoUser || {});

    return (
        <div className="h-[100dvh] overflow-hidden bg-[#f4f7fb] text-gray-900 dark:bg-[#0f1117] dark:text-white">
            <div className="grid h-full grid-cols-12">
                <aside className="hidden h-full border-r border-blue-100 bg-white/90 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#181b22]/90 md:col-span-3 md:block lg:col-span-2">
                    <Slider user={user} />
                </aside>

                <main className="col-span-12 h-full overflow-hidden md:col-span-9 lg:col-span-10">{children}</main>
            </div>
        </div>
    );
}

export default MessengerLayout;
