import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Button } from '../../components/ui/button';

export default function LikesModal({ open, onClose, likes = [] }) {
    useEffect(() => {
        if (open) document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[1000] bg-black/70 flex items-center justify-center p-3"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose?.();
            }}
        >
            <div className="w-full max-w-[520px] h-[70vh] bg-[#1c1c1c] rounded-2xl overflow-hidden text-white shadow-xl">
                {/* Header */}
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                    <div className="w-8" />
                    <div className="font-semibold">Lượt thích</div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center"
                        aria-label="Close"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* List */}
                <div className="h-full overflow-y-auto px-2 py-2">
                    {likes.length === 0 ? (
                        <div className="p-4 text-sm text-white/60">Chưa có lượt thích nào.</div>
                    ) : (
                        likes.map((u) => (
                            <div
                                key={u.id}
                                className="px-3 py-3 rounded-xl hover:bg-white/5 transition flex items-center justify-between gap-3"
                            >
                                <div className="flex items-center gap-3 min-w-0">
                                    <Avatar className="w-10 h-10">
                                        <AvatarImage src={u.avatar} />
                                        <AvatarFallback>{u.name?.charAt(0) || 'U'}</AvatarFallback>
                                    </Avatar>

                                    <div className="min-w-0">
                                        <div className="font-semibold text-sm truncate">{u.username || u.name}</div>
                                        {u.sub && <div className="text-xs text-white/60 truncate">{u.sub}</div>}
                                    </div>
                                </div>

                                <Button
                                    type="button"
                                    className="rounded-xl bg-[#4f6cff] hover:bg-[#3f59ff] text-white px-4"
                                    onClick={() => u.onFollow?.(u)}
                                >
                                    Theo dõi
                                </Button>
                            </div>
                        ))
                    )}

                    <div className="h-6" />
                </div>
            </div>
        </div>
    );
}
