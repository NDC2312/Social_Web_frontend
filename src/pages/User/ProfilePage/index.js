import { useState } from 'react';
import EditProfileModal from './EditProfileModal';
import ArchivePage from './ArchivePage';
import CreateStoryModal from './CreateStoryModal';
export default function ProfilePage() {
    const posts = Array.from({ length: 12 }).map((_, i) => ({
        id: i + 1,
        likes: [128, 542, 201, 889, 76, 341, 420, 154, 932, 287, 618, 190][i],
        comments: [12, 33, 8, 51, 4, 16, 28, 10, 65, 19, 37, 9][i],
        image:
            i % 4 === 0
                ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80'
                : i % 4 === 1
                  ? 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'
                  : i % 4 === 2
                    ? 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80'
                    : 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    }));
    const [activeView, setActiveView] = useState('profile');
    const openArchivePage = () => {
        setActiveView('archive');
    };

    const backToProfile = () => {
        setActiveView('profile');
    };
    const [highlights, setHighlights] = useState([
        { id: 1, label: 'Du lịch', cover: '', bg: 'bg-orange-100' },
        { id: 2, label: 'Cafe', cover: '', bg: 'bg-amber-100' },
        { id: 3, label: 'Bạn bè', cover: '', bg: 'bg-pink-100' },
        { id: 4, label: 'OOTD', cover: '', bg: 'bg-violet-100' },
        { id: 5, label: 'Food', cover: '', bg: 'bg-emerald-100' },
    ]);
    const [isCreateStoryOpen, setIsCreateStoryOpen] = useState(false);
    const openCreateStoryModal = () => {
        setIsCreateStoryOpen(true);
    };

    const closeCreateStoryModal = () => {
        setIsCreateStoryOpen(false);
    };

    const handleAddHighlight = (newHighlight) => {
        setHighlights((prev) => [
            ...prev,
            {
                id: Date.now(),
                ...newHighlight,
            },
        ]);
        setIsCreateStoryOpen(false);
    };

    const [isEditOpen, setIsEditOpen] = useState(false);

    const [profile, setProfile] = useState({
        username: 'trungbinh.dev',
        fullName: 'Trung Bình',
        badge: 'Xác minh',
        bio: 'Chia sẻ về cuộc sống, thiết kế UI, code giao diện và những thứ đẹp mắt mỗi ngày.',
        location: 'TP.HCM',
        tagline: '✨ Biến ý tưởng thành giao diện thật',
        website: 'trungbinh-portfolio.site',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80',
        posts: '128',
        followers: '18.4k',
        following: '386',
        status: 'Online',
    });

    const [formData, setFormData] = useState(profile);

    const openEditModal = () => {
        setFormData(profile);
        setIsEditOpen(true);
    };

    const closeEditModal = () => {
        setIsEditOpen(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = () => {
        setProfile(formData);
        setIsEditOpen(false);
    };
    if (activeView === 'archive') {
        return <ArchivePage onBack={backToProfile} />;
    }
    return (
        <>
            <div className="min-h-screen bg-[#fafafa] text-neutral-900">
                <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 md:px-8">
                    <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm md:p-8">
                        <div className="flex flex-col gap-8 md:flex-row md:items-start">
                            <div className="flex justify-center md:w-[240px] md:justify-start">
                                <div className="relative">
                                    <div className="rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[4px] shadow-md">
                                        <img
                                            src={profile.avatar}
                                            alt="avatar"
                                            className="h-28 w-28 rounded-full border-4 border-white object-cover md:h-40 md:w-40"
                                        />
                                    </div>
                                    <span className="absolute bottom-2 right-2 rounded-full border-4 border-white bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-white md:text-xs">
                                        {profile.status}
                                    </span>
                                </div>
                            </div>

                            <div className="flex-1">
                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h1 className="text-2xl font-semibold">{profile.username}</h1>
                                            <span className="text-blue-500 text-lg">✔️</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 grid grid-cols-3 gap-3 md:flex md:flex-wrap md:gap-8">
                                    <div className="rounded-2xl bg-neutral-50 px-4 py-3 text-center md:bg-transparent md:p-0 md:text-left">
                                        <div className="text-lg font-bold">{profile.posts}</div>
                                        <div className="text-sm text-neutral-500">bài viết</div>
                                    </div>
                                    <div className="rounded-2xl bg-neutral-50 px-4 py-3 text-center md:bg-transparent md:p-0 md:text-left">
                                        <div className="text-lg font-bold">{profile.followers}</div>
                                        <div className="text-sm text-neutral-500">người theo dõi</div>
                                    </div>
                                    <div className="rounded-2xl bg-neutral-50 px-4 py-3 text-center md:bg-transparent md:p-0 md:text-left">
                                        <div className="text-lg font-bold">{profile.following}</div>
                                        <div className="text-sm text-neutral-500">đang theo dõi</div>
                                    </div>
                                </div>

                                <div className="mt-6 max-w-2xl space-y-2">
                                    <h2 className="font-semibold">{profile.fullName}</h2>
                                    <p className="text-sm leading-6 text-neutral-600">
                                        {profile.bio}
                                        <br />
                                        {profile.location}
                                        <br />
                                        {profile.tagline}
                                    </p>
                                    <a
                                        href="#"
                                        className="inline-block text-sm font-medium text-blue-600 hover:underline"
                                    >
                                        {profile.website}
                                    </a>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <button
                                        onClick={openEditModal}
                                        className="rounded-2xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:scale-[1.02]"
                                    >
                                        Chỉnh sửa trang cá nhân
                                    </button>
                                    <button
                                        onClick={openArchivePage}
                                        className="rounded-2xl border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium transition hover:bg-neutral-50"
                                    >
                                        Kho lưu trữ
                                    </button>
                                    <button className="rounded-2xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-neutral-50">
                                        ...
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-4 overflow-x-auto pb-1">
                            {highlights.map((item) => (
                                <div key={item.id} className="flex min-w-[84px] flex-col items-center gap-2">
                                    <div
                                        className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-neutral-200 shadow-sm ${
                                            item.bg || 'bg-neutral-100'
                                        }`}
                                    >
                                        {item.cover ? (
                                            <img
                                                src={item.cover}
                                                alt={item.label}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <span className="text-sm font-medium text-neutral-600">
                                                {item.label[0]}
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-xs font-medium">{item.label}</span>
                                </div>
                            ))}

                            <button
                                onClick={openCreateStoryModal}
                                className="flex min-w-[84px] flex-col items-center gap-2"
                            >
                                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-neutral-300 bg-white text-3xl text-neutral-400 transition hover:bg-neutral-50">
                                    +
                                </div>
                                <span className="text-xs font-medium">Mới</span>
                            </button>
                        </div>
                    </div>

                    <div className="mt-8 rounded-3xl border border-neutral-200 bg-white p-3 shadow-sm md:p-4">
                        <div className="mb-4 flex items-center justify-center gap-8 border-b border-neutral-200 pb-3 text-sm font-medium text-neutral-500">
                            <button className="border-b-2 border-neutral-900 pb-2 text-neutral-900">Bài viết</button>
                            <button className="pb-2 hover:text-neutral-900">Reels</button>
                            <button className="pb-2 hover:text-neutral-900">Được gắn thẻ</button>
                        </div>

                        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                            {posts.map((post) => (
                                <div
                                    key={post.id}
                                    className="group relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 shadow-sm"
                                >
                                    <img
                                        src={post.image}
                                        alt={`post-${post.id}`}
                                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/35" />
                                    <div className="absolute inset-0 flex items-center justify-center gap-6 opacity-0 transition group-hover:opacity-100">
                                        <div className="text-sm font-semibold text-white">❤ {post.likes}</div>
                                        <div className="text-sm font-semibold text-white">💬 {post.comments}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <CreateStoryModal isOpen={isCreateStoryOpen} onClose={closeCreateStoryModal} onSave={handleAddHighlight} />
            <EditProfileModal
                isOpen={isEditOpen}
                onClose={closeEditModal}
                formData={formData}
                onChange={handleChange}
                onSave={handleSave}
            />
        </>
    );
}
