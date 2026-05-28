import { useEffect, useMemo, useRef, useState } from 'react';
import { X, MoreHorizontal, Heart, SendHorizontal, MessageCircle } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Keyboard } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Button } from '../../components/ui/button';

export default function PostDetailModal({ open, onClose, post, currentUser, onSubmitComment }) {
    const [commentText, setCommentText] = useState('');
    const inputRef = useRef(null);
    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 100);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [open, post?._id]);

    const comments = useMemo(() => post?.comments || [], [post]);
    const mediaItems = useMemo(() => {
        if (Array.isArray(post?.media) && post.media.length > 0) {
            return post.media;
        }

        if (post?.firstMedia) {
            return [post.firstMedia];
        }

        if (post?.image) {
            return [{ url: post.image, type: 'image' }];
        }

        return [];
    }, [post]);
    const authorName = post?.author?.fullName || post?.author?.name || currentUser?.fullName || 'Người dùng';

    const authorUsername = post?.author?.username || currentUser?.username || 'studyconnect';

    const authorAvatar = post?.author?.avatar || currentUser?.avatar || '';

    const caption = post?.caption || post?.content || '';

    const createdAt = post?.createdAt || post?.timestamp || '';

    const handleSubmit = () => {
        const value = commentText.trim();

        if (!value) return;

        onSubmitComment?.(value);
        setCommentText('');

        setTimeout(() => inputRef.current?.focus(), 100);
    };

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-3"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) {
                    onClose?.();
                }
            }}
        >
            <div className="relative grid h-[92vh] w-full max-w-6xl overflow-hidden rounded-xl bg-white shadow-2xl md:grid-cols-[minmax(0,1fr)_430px]">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
                    aria-label="Đóng"
                >
                    <X className="h-5 w-5" />
                </button>

                {/* LEFT: full media */}
                <div className="hidden min-w-0 bg-black md:block">
                    {mediaItems.length > 0 ? (
                        <Swiper
                            modules={[Navigation, Pagination, Keyboard]}
                            navigation={mediaItems.length > 1}
                            pagination={mediaItems.length > 1 ? { clickable: true } : false}
                            keyboard={{ enabled: true }}
                            className="h-full w-full"
                            style={{ height: '100%' }}
                        >
                            {mediaItems.map((media, index) => {
                                const mediaUrl = media?.url || media;
                                const mediaType = media?.type || 'image';

                                return (
                                    <SwiperSlide key={media?.public_id || mediaUrl || index} className="h-full">
                                        <div className="flex h-full min-h-[92vh] w-full items-center justify-center bg-black">
                                            {mediaType === 'video' ? (
                                                <video src={mediaUrl} controls className="h-full w-full object-cover" />
                                            ) : (
                                                <img
                                                    src={mediaUrl}
                                                    alt={`post-media-${index}`}
                                                    className="h-full w-full object-cover"
                                                />
                                            )}
                                        </div>
                                    </SwiperSlide>
                                );
                            })}
                        </Swiper>
                    ) : (
                        <div className="flex h-full w-full items-center justify-center px-8 text-center text-white">
                            <p className="max-w-xl text-xl font-semibold leading-9">
                                {caption || 'Bài viết không có ảnh'}
                            </p>
                        </div>
                    )}
                </div>

                {/* RIGHT: Instagram-like info/comment panel */}
                <div className="z-10 flex min-w-0 flex-col bg-white text-gray-900">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                                <Avatar className="h-10 w-10 border-2 border-white">
                                    <AvatarImage src={authorAvatar} />
                                    <AvatarFallback>{authorName?.charAt(0) || 'U'}</AvatarFallback>
                                </Avatar>
                            </div>

                            <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                    <p className="truncate text-sm font-bold">{authorUsername}</p>
                                    <span className="text-xs text-blue-500">●</span>
                                    <button className="text-sm font-semibold text-blue-600">Theo dõi</button>
                                </div>

                                <p className="truncate text-xs text-gray-500">StudyConnect</p>
                            </div>
                        </div>

                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-100">
                            <MoreHorizontal className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Comments */}
                    <div className="flex-1 overflow-y-auto px-4 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                        <div className="space-y-5">
                            {/* Caption as first item */}
                            <div className="flex items-start gap-3">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src={authorAvatar} />
                                    <AvatarFallback>{authorName?.charAt(0) || 'U'}</AvatarFallback>
                                </Avatar>

                                <div className="min-w-0 flex-1">
                                    <p className="text-sm leading-6">
                                        <span className="mr-1.5 font-bold">{authorUsername}</span>
                                        <span>{caption || 'Không có nội dung'}</span>
                                    </p>

                                    <div className="mt-1 flex items-center gap-4 text-xs font-semibold text-gray-500">
                                        <span>
                                            {createdAt ? new Date(createdAt).toLocaleDateString('vi-VN') : 'Vừa xong'}
                                        </span>
                                        <button>Xem bản dịch</button>
                                    </div>
                                </div>
                            </div>

                            {comments.length === 0 ? (
                                <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
                                    <MessageCircle className="mb-3 h-12 w-12 text-gray-300" />
                                    <h3 className="text-sm font-bold">Chưa có bình luận nào</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Hãy là người đầu tiên bình luận bài viết này.
                                    </p>
                                </div>
                            ) : (
                                comments.map((comment) => {
                                    const commentAuthorName =
                                        comment?.author?.fullName || comment?.author?.name || 'Người dùng';

                                    const commentUsername = comment?.author?.username || commentAuthorName;

                                    return (
                                        <div key={comment._id || comment.id} className="flex items-start gap-3">
                                            <Avatar className="h-9 w-9">
                                                <AvatarImage src={comment?.author?.avatar} />
                                                <AvatarFallback>{commentAuthorName?.charAt(0) || 'U'}</AvatarFallback>
                                            </Avatar>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm leading-6">
                                                    <span className="mr-1.5 font-bold">{commentUsername}</span>
                                                    <span>{comment?.content}</span>
                                                </p>

                                                <div className="mt-1 flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500">
                                                    <span>{comment?.timestamp || 'Vừa xong'}</span>

                                                    {(comment?.likes || comment?.likesCount) > 0 && (
                                                        <span>{comment?.likes || comment?.likesCount} lượt thích</span>
                                                    )}

                                                    <button>Trả lời</button>
                                                    <button>Xem bản dịch</button>
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                className="pt-1 text-gray-500 transition hover:text-red-500"
                                                aria-label="Thích bình luận"
                                            >
                                                <Heart className="h-4 w-4" />
                                            </button>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* Footer action + input */}
                    <div className="border-t border-gray-200">
                        <div className="flex items-center justify-between px-4 py-3">
                            <div className="flex items-center gap-4">
                                <button className="transition hover:text-red-500">
                                    <Heart className="h-6 w-6" />
                                </button>

                                <button className="transition hover:text-blue-600">
                                    <MessageCircle className="h-6 w-6" />
                                </button>

                                <button className="transition hover:text-blue-600">
                                    <SendHorizontal className="h-6 w-6" />
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 px-4 pb-4">
                            <input
                                ref={inputRef}
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleSubmit();
                                    }
                                }}
                                placeholder="Thêm bình luận..."
                                className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                            />

                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={!commentText.trim()}
                                className="text-sm font-bold text-blue-600 transition disabled:text-blue-300"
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
