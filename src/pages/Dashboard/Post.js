import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Button } from '../../components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import PostDetailModal from './PostDetailModal';
import LikesModal from './LikesModal';
import ShareModal from './ShareModal';

export default function Post({ post, currentUser, onLike, onComment, onEdit, onDelete }) {
    const [isLiked, setIsLiked] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [openDetail, setOpenDetail] = useState(false);
    const [openLikes, setOpenLikes] = useState(false);
    const [openShare, setOpenShare] = useState(false);

    const likesList = post?.likedBy || [
        {
            id: 'u1',
            name: 'taka_portrait_',
            username: 'taka_portrait_',
            sub: 'TAAAKI INUKAI',
            avatar: 'https://i.pravatar.cc/150?img=12',
        },
        {
            id: 'u2',
            name: 'maguro7586',
            username: 'maguro7586',
            sub: 'まぐろ',
            avatar: 'https://i.pravatar.cc/150?img=33',
        },
    ];

    const handleLike = () => {
        setIsLiked(!isLiked);
        if (onLike) onLike();
    };

    const handleComment = () => {
        setOpenDetail(true);
    };

    const handleSubmitComment = () => {
        if (commentText.trim()) {
            if (onComment) onComment(commentText);
            setCommentText('');
        }
    };
    const authorId = post?.author?.id || post?.author?._id || post?.author?.userId;
    const currentId = currentUser?.id || currentUser?._id || currentUser?.userId;

    const isOwner = authorId && currentId ? authorId === currentId : post?.author?.name === currentUser?.fullName;

    const [isPinned, setIsPinned] = useState(!!post?.isPinned);
    const [privacy, setPrivacy] = useState(post?.privacy || 'PUBLIC'); // PUBLIC | FRIENDS | ONLY_ME
    const [commentsEnabled, setCommentsEnabled] = useState(post?.commentsEnabled ?? true);

    const handleTogglePin = () => {
        setIsPinned((prev) => {
            const next = !prev;
            toast(next ? 'Đã ghim bài viết' : 'Đã bỏ ghim');
            return next;
        });
    };

    const handleToggleComments = () => {
        setCommentsEnabled((prev) => {
            const next = !prev;
            toast(next ? 'Đã bật bình luận' : 'Đã tắt bình luận');
            return next;
        });
    };

    const handleSetPrivacy = (value) => {
        setPrivacy(value);
        toast(
            value === 'PUBLIC' ? 'Đã đặt: Công khai' : value === 'FRIENDS' ? 'Đã đặt: Bạn bè' : 'Đã đặt: Chỉ mình tôi',
        );
        // TODO: call API update privacy
    };

    const handleSavePost = () => toast('Đã lưu bài viết');
    const handleCopyLink = async () => {
        try {
            const url = `${window.location.origin}/posts/${post?.id}`;
            await navigator.clipboard.writeText(url);
            toast('Đã sao chép liên kết');
        } catch {
            toast('Không thể sao chép liên kết');
        }
    };
    const handleHidePost = () => toast('Đã ẩn bài viết khỏi bảng tin');
    const handleUnfollow = () => toast('Đã tắt theo dõi người này');
    const handleReport = () => toast('Đã gửi báo cáo');

    return (
        <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden mb-4">
            {/* Header */}
            <div className="p-4 flex items-start justify-between relative z-10">
                <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 cursor-pointer">
                        <AvatarImage src={post?.author?.avatar} />
                        <AvatarFallback>{post?.author?.name?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>

                    <div>
                        <div className="flex items-center gap-1">
                            <span className="font-semibold text-sm cursor-pointer hover:underline">
                                {post?.author?.name}
                            </span>

                            {post?.author?.isVerified && (
                                <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            )}
                        </div>

                        <div className="text-xs text-muted-foreground">{post?.timestamp}</div>
                    </div>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full">
                            <MoreHorizontal className="w-5 h-5" />
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="w-56 z-[9999]">
                        {isOwner ? (
                            <>
                                <DropdownMenuItem onClick={onEdit}>
                                    <Edit className="w-4 h-4 mr-2" />
                                    Chỉnh sửa
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={handleTogglePin}>
                                    <span className="mr-2">📌</span>
                                    {isPinned ? 'Bỏ ghim' : 'Ghim bài viết'}
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={() => handleSetPrivacy('PUBLIC')}>
                                    <span className="mr-2">🌍</span>
                                    Quyền riêng tư: Công khai
                                    {privacy === 'PUBLIC' ? <span className="ml-auto">✓</span> : null}
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={() => handleSetPrivacy('FRIENDS')}>
                                    <span className="mr-2">👥</span>
                                    Quyền riêng tư: Bạn bè
                                    {privacy === 'FRIENDS' ? <span className="ml-auto">✓</span> : null}
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={() => handleSetPrivacy('ONLY_ME')}>
                                    <span className="mr-2">🔒</span>
                                    Quyền riêng tư: Chỉ mình tôi
                                    {privacy === 'ONLY_ME' ? <span className="ml-auto">✓</span> : null}
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={handleToggleComments}>
                                    <span className="mr-2">💬</span>
                                    {commentsEnabled ? 'Tắt bình luận' : 'Bật bình luận'}
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={onDelete} className="text-red-600">
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Xóa
                                </DropdownMenuItem>
                            </>
                        ) : (
                            <>
                                <DropdownMenuItem onClick={handleSavePost}>
                                    <span className="mr-2">🔖</span>
                                    Lưu bài viết
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={handleCopyLink}>
                                    <span className="mr-2">🔗</span>
                                    Sao chép liên kết
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={handleHidePost}>
                                    <span className="mr-2">🙈</span>
                                    Ẩn bài viết
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={handleUnfollow}>
                                    <span className="mr-2">🚫</span>
                                    Bỏ theo dõi
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={handleReport} className="text-red-600">
                                    <span className="mr-2">🚩</span>
                                    Báo cáo
                                </DropdownMenuItem>
                            </>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Content */}
            <div className="px-4 pb-3">
                <p className="text-foreground whitespace-pre-wrap">{post?.content}</p>
            </div>

            {/* Image */}
            {post?.image && (
                <div className="w-full" onClick={() => setOpenDetail(true)}>
                    <img
                        src={post.image}
                        alt="Post content"
                        className="w-full h-auto max-h-[600px] object-cover cursor-pointer"
                    />
                </div>
            )}

            {/* IG Actions */}
            <div className="px-4 pt-3 pb-2">
                <div className="flex items-center justify-between">
                    {/* left icons */}
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleLike}
                                className="flex items-center gap-2 text-foreground hover:opacity-80 transition"
                                aria-label="Like"
                            >
                                <Heart className={`w-6 h-6 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                            </button>

                            <button
                                type="button"
                                onClick={() => setOpenLikes(true)}
                                className="text-sm text-muted-foreground hover:underline"
                                aria-label="Open likes list"
                            >
                                {(post?.likes || 0) + (isLiked ? 1 : 0)}
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={handleComment}
                            className="flex items-center gap-2 text-foreground hover:opacity-80 transition"
                            aria-label="Comment"
                        >
                            <MessageCircle className="w-6 h-6" />
                            <span className="text-sm text-muted-foreground">{post?.comments?.length || 0}</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setOpenShare(true)}
                            className="flex items-center gap-2 text-foreground hover:opacity-80 transition"
                            aria-label="Share"
                        >
                            <Send className="w-6 h-6" />
                        </button>
                    </div>

                    {/* right icon */}
                    <button
                        type="button"
                        onClick={() => toast('Chức năng đang cập nhật...')}
                        className="text-foreground hover:opacity-80 transition"
                        aria-label="Save"
                    >
                        <Bookmark className="w-6 h-6" />
                    </button>
                </div>

                {/* optional small summary like IG */}
                {/* <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
                    <span className="cursor-pointer hover:underline">
                        {(post?.likes || 0) + (isLiked ? 1 : 0)} lượt thích
                    </span>
                    <div className="flex items-center gap-4">
                        <span className="cursor-pointer hover:underline" onClick={handleComment}>
                            {post?.comments?.length || 0} bình luận
                        </span>
                        <span className="cursor-pointer hover:underline">{post?.shares || 0} chia sẻ</span>
                    </div>
                </div> */}
            </div>

            {/* Comments Section */}
            <PostDetailModal
                open={openDetail}
                onClose={() => setOpenDetail(false)}
                post={post}
                currentUser={currentUser}
                onSubmitComment={(text) => {
                    // bạn muốn gọi API hay update state ở Dashboard thì hook vào onComment
                    onComment?.(text);
                }}
            />

            <LikesModal open={openLikes} onClose={() => setOpenLikes(false)} likes={likesList} />

            <ShareModal
                open={openShare}
                onClose={() => setOpenShare(false)}
                post={post}
                currentUser={currentUser}
                onShare={(payload) => console.log('share payload:', payload)}
            />
        </div>
    );
}
