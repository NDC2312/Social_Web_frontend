import { useState } from 'react';
import { useSelector } from 'react-redux';

import Slider from '../components/Slider';
import Suggest from '../components/Suggest';
import SearchPanel from '../components/search/SearchPanel';

import DashboardPage from '../../pages/Dashboard';

function DashboardLayout({ children }) {
    const { theme } = useSelector((state) => state.theme);
    const user = useSelector((state) => state.user?.infoUser || {});

    const [openPanel, setOpenPanel] = useState(null);

    const isSearchOpen = openPanel === 'search';

    const handleOpenSearch = () => {
        setOpenPanel((prev) => (prev === 'search' ? null : 'search'));
    };

    const handleClosePanel = () => {
        setOpenPanel(null);
    };

    return (
        <div className="h-[100dvh] overflow-hidden bg-white text-gray-900 dark:bg-[#0f1117] dark:text-white">
            <div className="relative h-full w-full">
                <div className="grid h-full grid-cols-12 gap-4 md:gap-5 lg:gap-8">
                    <aside className="hidden h-full overflow-visible md:col-span-4 md:block lg:col-span-3">
                        <div className="h-full bg-white/80 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#181b22]/80">
                            <div className="h-full w-[285px] px-3">
                                <Slider
                                    user={user}
                                    activePanel={openPanel}
                                    onOpenSearch={handleOpenSearch}
                                    onClosePanel={handleClosePanel}
                                />
                            </div>
                        </div>
                    </aside>

                    <main
                        id="dashboard-scroll-container"
                        className="col-span-12 h-full overflow-y-auto overscroll-contain pb-24 md:col-span-8 lg:col-span-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                    >
                        <div className="mx-auto w-full max-w-[680px]">
                            {children || <DashboardPage user={user} theme={theme} />}
                        </div>
                    </main>

                    <aside className="hidden h-full overflow-y-auto overscroll-contain border-l border-blue-100 bg-white/80 p-3 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#181b22]/80 lg:col-span-3 lg:block">
                        <Suggest />
                    </aside>
                </div>

                {/* Desktop overlay */}
                <button
                    type="button"
                    onClick={handleClosePanel}
                    className={`
                        fixed inset-0 z-30 hidden bg-black/10 backdrop-blur-[1px]
                        transition-opacity duration-300 ease-out md:block
                        ${isSearchOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}
                    `}
                    aria-label="Đóng tìm kiếm"
                />

                {/* Desktop search panel */}
                <div
                    className={`
                        fixed bottom-4 left-[300px] top-4 z-40 hidden w-[420px]
                        overflow-hidden rounded-[28px] border border-blue-100/80
                        bg-white/95 shadow-[0_24px_80px_rgba(15,23,42,0.22)]
                        backdrop-blur-2xl transition-all duration-300 ease-out
                        dark:border-white/10 dark:bg-[#181b22]/95 md:block
                        ${
                            isSearchOpen
                                ? 'translate-x-0 scale-100 opacity-100'
                                : '-translate-x-8 scale-[0.97] opacity-0 pointer-events-none'
                        }
                    `}
                >
                    <SearchPanel onClose={handleClosePanel} />
                </div>

                {/* Mobile search panel */}
                <div
                    className={`
                        fixed inset-0 z-50 bg-white transition-all duration-300 ease-out
                        dark:bg-[#181b22] md:hidden
                        ${
                            isSearchOpen
                                ? 'translate-y-0 scale-100 opacity-100'
                                : 'translate-y-6 scale-[0.98] opacity-0 pointer-events-none'
                        }
                    `}
                >
                    <SearchPanel onClose={handleClosePanel} />
                </div>
            </div>
        </div>
    );
}

export default DashboardLayout;
