import { useEffect, useMemo, useRef, useState } from 'react';
import { X, MoreHorizontal, Heart } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Button } from '../../components/ui/button';

export default function PostDetailModal({ open, onClose, post, currentUser, onSubmitComment }) {
    const [commentText, setCommentText] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (open) {
            // focus input khi mở
            setTimeout(() => inputRef.current?.focus(), 0);
            // khóa scroll body
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    const comments = useMemo(() => post?.comments || [], [post]);

    const handleSubmit = () => {
        const v = commentText.trim();
        if (!v) return;
        onSubmitComment?.(v);
        setCommentText('');
        setTimeout(() => inputRef.current?.focus(), 0);
    };

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[999] bg-black/70 flex items-center justify-center p-3"
            onMouseDown={(e) => {
                // click backdrop để đóng
                if (e.target === e.currentTarget) onClose?.();
            }}
        >
            <div className="w-full max-w-5xl h-[82vh] bg-[#111] rounded-xl overflow-hidden flex">
                {/* LEFT: media */}
                <div className="flex-1 bg-black flex items-center justify-center relative">
                    {post?.image ? (
                        <img src={post.image} alt="post" className="max-h-full max-w-full object-contain" />
                    ) : (
                        <div className="text-white/60 text-sm">Không có ảnh</div>
                    )}

                    {/* close */}
                    <button
                        type="button"
                        onClick={onClose}
                        className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                        aria-label="Close"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* RIGHT: comments panel */}
                <div className="w-[420px] bg-[#1c1c1c] text-white flex flex-col">
                    {/* header */}
                    <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar className="w-8 h-8">
                                <AvatarImage src={post?.author?.avatar} />
                                <AvatarFallback>{post?.author?.name?.charAt(0) || 'U'}</AvatarFallback>
                            </Avatar>
                            <div className="text-sm font-semibold">{post?.author?.name}</div>
                        </div>

                        <Button variant="ghost" size="icon" className="rounded-full text-white hover:bg-white/10">
                            <MoreHorizontal className="w-5 h-5" />
                        </Button>
                    </div>

                    {/* caption */}
                    <div className="px-4 py-3 border-b border-white/10">
                        <div className="flex items-start gap-3">
                            <Avatar className="w-8 h-8">
                                <AvatarImage src={post?.author?.avatar} />
                                <AvatarFallback>{post?.author?.name?.charAt(0) || 'U'}</AvatarFallback>
                            </Avatar>
                            <div className="text-sm leading-relaxed">
                                <span className="font-semibold mr-2">{post?.author?.name}</span>
                                <span className="text-white/90">{post?.content}</span>
                                <div className="mt-1 text-xs text-white/50">{post?.timestamp || ''}</div>
                            </div>
                        </div>
                    </div>

                    {/* comments list */}
                    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
                        {comments.length === 0 ? (
                            <div className="text-sm text-white/50">Chưa có bình luận nào.</div>
                        ) : (
                            comments.map((c) => (
                                <div key={c.id} className="flex items-start gap-3">
                                    <Avatar className="w-8 h-8">
                                        <AvatarImage src={c?.author?.avatar} />
                                        <AvatarFallback>{c?.author?.name?.charAt(0) || 'U'}</AvatarFallback>
                                    </Avatar>

                                    <div className="min-w-0 flex-1">
                                        <div className="text-sm">
                                            <span className="font-semibold mr-2">{c?.author?.name}</span>
                                            <span className="text-white/90">{c?.content}</span>
                                        </div>
                                        <div className="mt-1 text-xs text-white/50 flex items-center gap-4">
                                            <span>{c?.timestamp}</span>
                                            <span>{c?.likes || 0} lượt thích</span>
                                            <button className="hover:text-white/80">Trả lời</button>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        className="text-white/60 hover:text-white transition pt-1"
                                        aria-label="Like comment"
                                    >
                                        <Heart className="w-4 h-4" />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>

                    {/* footer input */}
                    <div className="px-4 py-3 border-t border-white/10">
                        <div className="flex items-center gap-3">
                            <Avatar className="w-8 h-8">
                                <AvatarImage src={currentUser?.avatar} />
                                <AvatarFallback>{currentUser?.fullName?.charAt(0) || 'U'}</AvatarFallback>
                            </Avatar>

                            <input
                                ref={inputRef}
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                                placeholder="Bình luận..."
                                className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-white/40"
                            />

                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={!commentText.trim()}
                                className="text-sky-400 disabled:text-white/30 font-semibold text-sm"
                            >
                                Đăng
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
