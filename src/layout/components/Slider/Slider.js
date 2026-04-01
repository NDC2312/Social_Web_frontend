import { useMemo, useState, useEffect } from 'react';
import {
    Home,
    Clapperboard,
    MessageCircle,
    Search,
    Compass,
    Heart,
    PlusSquare,
    User,
    Menu,
    X,
    Instagram,
} from 'lucide-react';

import SearchPanel from './panels/SearchPanel';
import NotificationsPanel from './panels/NotificationsPanel';
import { recentSearchesMock, suggestFollowsMock } from './mock';

export default function Slider({ user }) {
    const [panel, setPanel] = useState(null);
    const [isMd, setIsMd] = useState(() => window.innerWidth >= 768);

    useEffect(() => {
        const handleResize = () => setIsMd(window.innerWidth >= 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const isPanelOpen = panel === 'search' || panel === 'notifications';
    const collapsed = isMd && isPanelOpen;
    const sidebarWidth = collapsed ? 72 : 260;

    const togglePanel = (panelName) => {
        setPanel((prev) => (prev === panelName ? null : panelName));
    };

    const navItems = useMemo(
        () => [
            { id: 'home', label: 'Trang chủ', icon: Home, path: '/' },
            { id: 'reels', label: 'Reels', icon: Clapperboard, path: '/reels' },
            { id: 'messages', label: 'Tin nhắn', icon: MessageCircle, path: '/messages' },
            { id: 'search', label: 'Tìm kiếm', icon: Search, action: () => togglePanel('search') },
            { id: 'explore', label: 'Khám phá', icon: Compass, path: '/explore' },
            { id: 'notifications', label: 'Thông báo', icon: Heart, action: () => togglePanel('notifications') },
            { id: 'create', label: 'Tạo', icon: PlusSquare, path: '/create' },
            { id: 'profile', label: 'Trang cá nhân', icon: User, path: '/profile' },
        ],
        [],
    );

    const bottomItems = useMemo(
        () => [
            { id: 'more', label: 'Xem thêm', icon: Menu, action: () => console.log('open more menu') },
            { id: 'meta', label: 'Cũng của Meta', icon: Instagram, path: '/meta' },
        ],
        [],
    );

    const panelTitle = panel === 'search' ? 'Tìm kiếm' : 'Thông báo';

    const renderItem = (item, isBottom = false) => {
        const Icon = item.icon;
        const active = panel === item.id;

        const itemClass = `
            group w-full flex items-center rounded-2xl transition-all duration-200
            ${collapsed ? 'justify-center px-2 py-3' : 'gap-4 px-3 py-3'}
            ${active ? 'bg-muted font-semibold' : 'hover:bg-muted/70'}
            ${isBottom ? '' : ''}
        `;

        const content = (
            <>
                <div className="relative flex items-center justify-center">
                    <Icon
                        className={`h-6 w-6 transition-transform duration-200 ${
                            active ? 'scale-110' : 'group-hover:scale-105'
                        }`}
                    />
                    {item.id === 'notifications' && !collapsed && (
                        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
                    )}
                </div>

                {!collapsed && <span className="truncate text-[15px]">{item.label}</span>}
            </>
        );

        if (item.action) {
            return (
                <button type="button" key={item.id} onClick={item.action} className={itemClass}>
                    {content}
                </button>
            );
        }

        return (
            <a key={item.id} href={item.path} className={itemClass}>
                {content}
            </a>
        );
    };

    return (
        <div className="relative flex h-screen w-full overflow-visible bg-background text-foreground">
            {/* Mobile overlay */}
            {!isMd && isPanelOpen && (
                <button
                    type="button"
                    onClick={() => setPanel(null)}
                    className="absolute inset-0 z-30 bg-black/40 backdrop-blur-[1px]"
                    aria-label="Close overlay"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    relative z-40 flex h-full shrink-0 flex-col justify-between border-r border-border bg-background
                    transition-all duration-300
                    ${collapsed ? 'w-[72px]' : 'w-[260px]'}
                    ${!isMd ? 'hidden md:flex' : 'flex'}
                `}
            >
                <div className="flex h-full flex-col">
                    <div className={`px-3 pb-4 pt-5 ${collapsed ? 'flex justify-center' : ''}`}>
                        {/* {collapsed ? (
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl hover:bg-muted transition">
                                <Instagram className="h-7 w-7" />
                            </div>
                        ) : (
                            <div className="px-3 py-2 text-2xl font-bold tracking-tight">Instagram</div>
                        )} */}
                    </div>

                    <div className="flex-1 space-y-1 px-2">{navItems.map((item) => renderItem(item))}</div>

                    <div className="space-y-1 border-t border-border px-2 py-3">
                        {bottomItems.map((item) => renderItem(item, true))}
                    </div>
                </div>
            </aside>

            {/* Mobile bottom nav */}
            {!isMd && (
                <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-16 items-center justify-around border-t border-border bg-background md:hidden">
                    {navItems.slice(0, 5).map((item) => {
                        const Icon = item.icon;
                        const active = panel === item.id;

                        if (item.action) {
                            return (
                                <button
                                    type="button"
                                    key={item.id}
                                    onClick={item.action}
                                    className="flex flex-col items-center justify-center gap-1"
                                >
                                    <Icon className={`h-6 w-6 ${active ? 'scale-110' : ''}`} />
                                </button>
                            );
                        }

                        return (
                            <a
                                key={item.id}
                                href={item.path}
                                className="flex flex-col items-center justify-center gap-1"
                            >
                                <Icon className="h-6 w-6" />
                            </a>
                        );
                    })}
                </nav>
            )}

            {/* Panel desktop */}
            {isMd && (
                <section
                    className={`
            absolute top-0 z-30 h-full overflow-hidden border-r border-border bg-background shadow-xl
            transition-all duration-300
            ${isPanelOpen ? 'w-[380px] opacity-100' : 'w-0 opacity-0'}
        `}
                    style={{ left: sidebarWidth }}
                >
                    <div className="flex h-full w-[380px] flex-col">
                        <div className="flex items-center justify-between border-b border-border px-5 py-4">
                            <h2 className="text-xl font-semibold">{panelTitle}</h2>
                            <button
                                type="button"
                                onClick={() => setPanel(null)}
                                className="rounded-xl p-2 transition hover:bg-muted"
                                aria-label="Close panel"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto">
                            {panel === 'search' && <SearchPanel recentSearches={recentSearchesMock} />}
                            {panel === 'notifications' && <NotificationsPanel suggestFollows={suggestFollowsMock} />}
                        </div>
                    </div>
                </section>
            )}

            {/* Panel mobile */}
            {!isMd && (
                <section
                    className={`
                        absolute right-0 top-0 z-40 h-full w-[88%] max-w-[380px] border-l border-border bg-background shadow-2xl
                        transition-transform duration-300
                        ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'}
                    `}
                >
                    <div className="flex h-full flex-col">
                        <div className="flex items-center justify-between border-b border-border px-4 py-4">
                            <h2 className="text-lg font-semibold">{panelTitle}</h2>
                            <button
                                type="button"
                                onClick={() => setPanel(null)}
                                className="rounded-xl p-2 transition hover:bg-muted"
                                aria-label="Close panel"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto pb-16">
                            {panel === 'search' && <SearchPanel recentSearches={recentSearchesMock} />}
                            {panel === 'notifications' && <NotificationsPanel suggestFollows={suggestFollowsMock} />}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
