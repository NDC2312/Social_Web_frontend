import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

import StoriesBar from './StoriesBar';
import Modal from './Modal';
import Post from './Post';

import * as PostServices from '../../services/posts.services';

function Dashboard({ user, theme }) {
    const [text, setText] = useState('');
    const [attachment, setAttachment] = useState('');
    const [openModal, setOpenModal] = useState(false);
    const [loadingCreateNewPost, setLoadingCreateNewPost] = useState(false);
    // console.log(user);
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        const fakePosts = [
            {
                id: '1',
                author: {
                    name: 'Nam Dev',
                    avatar: 'https://i.pravatar.cc/150?img=3',
                    isVerified: true,
                },
                content: 'Hôm nay code từ sáng tới tối mà bug vẫn không tha 😭',
                timestamp: '2 giờ trước',
                likes: 12,
                shares: 2,
                image: 'https://picsum.photos/600/400?random=1',
                comments: [
                    {
                        id: 'c1',
                        author: {
                            name: 'Linh Cute',
                            avatar: 'https://i.pravatar.cc/150?img=5',
                        },
                        content: 'Bug là người bạn thân thiết nhất của dev mà 😂',
                        timestamp: '1 giờ trước',
                        likes: 3,
                    },
                ],
            },
            {
                id: '2',
                author: {
                    name: 'React Master',
                    avatar: 'https://i.pravatar.cc/150?img=8',
                    isVerified: false,
                },
                content: 'Học React mà không biết useEffect là coi như toang 💀',
                timestamp: '5 giờ trước',
                likes: 25,
                shares: 5,
                image: 'https://picsum.photos/600/400?random=2',
                comments: [],
            },
        ];

        setPosts(fakePosts);
    }, []);
    const form = () => {
        return (
            <StoriesBar
                user={user}
                stories={[
                    {
                        id: 1,
                        name: '2imtist',
                        avatar: 'https://scontent-hkg4-2.xx.fbcdn.net/v/t39.30808-6/635487126_930749136018480_7133506405462060774_n.jpg?stp=dst-jpg_p180x540_tt6&_nc_cat=111&ccb=1-7&_nc_sid=e06c5d&_nc_eui2=AeGC809_1f6iB7LdhNn8RUGLiGKU2UFhaSaIYpTZQWFpJsHeB6Wgxdm5wl1Zh98_gAeI9QcGaW-dn09mD2LfOR3r&_nc_ohc=36oEF3oSNJsQ7kNvwHKivKV&_nc_oc=AdkhtxifbeVbD7a9KaacL4xLqFb1TXMDbRA1Iug_ew4JnNiAiA8O0LG03l3tMyHuPjmcJYkTmImfYVkCL0AUlEvO&_nc_zt=23&_nc_ht=scontent-hkg4-2.xx&_nc_gid=7OZ73gFwSjLthhNASwyRiQ&oh=00_AftKONulQQkYiKx1BdTMeFqce9BDNxMVHYp3Mr_eKRdHqw&oe=699CA949',
                        seen: false,
                    },
                    {
                        id: 2,
                        name: 'junig_eiu',
                        avatar: 'https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/632916147_933194199238107_2210264663328571662_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF6cV2Fh0yRZLTe1sYg11RLSNbckNccLzdI1tyQ1xwvNzopI1cGQXpp5GQtPzF8WKWKy62a3mN0ubzs32b8TL1_&_nc_ohc=VuByPF3P5RAQ7kNvwFM7JbA&_nc_oc=AdmX0SCrDPmGUwgz3F28wfhBOUu3HPGkFEp2z0FRSZFwZ4JQ59jWGM2p4opTPKAh3i29QH3XQ5PsNMwtjsMOciiE&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=7asfPFHduX-Fmxi4HjZUJA&oh=00_AftIA-o8zvSCRpeE0yL8SbYn6cZFPEQX0L0OU-u_vU_KGw&oe=699CC4EB',
                        seen: true,
                    },
                    {
                        id: 3,
                        name: 'junig_eiu',
                        avatar: 'https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/632916147_933194199238107_2210264663328571662_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF6cV2Fh0yRZLTe1sYg11RLSNbckNccLzdI1tyQ1xwvNzopI1cGQXpp5GQtPzF8WKWKy62a3mN0ubzs32b8TL1_&_nc_ohc=VuByPF3P5RAQ7kNvwFM7JbA&_nc_oc=AdmX0SCrDPmGUwgz3F28wfhBOUu3HPGkFEp2z0FRSZFwZ4JQ59jWGM2p4opTPKAh3i29QH3XQ5PsNMwtjsMOciiE&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=7asfPFHduX-Fmxi4HjZUJA&oh=00_AftIA-o8zvSCRpeE0yL8SbYn6cZFPEQX0L0OU-u_vU_KGw&oe=699CC4EB',
                        seen: true,
                    },
                    {
                        id: 4,
                        name: 'junig_eiu',
                        avatar: 'https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/632916147_933194199238107_2210264663328571662_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF6cV2Fh0yRZLTe1sYg11RLSNbckNccLzdI1tyQ1xwvNzopI1cGQXpp5GQtPzF8WKWKy62a3mN0ubzs32b8TL1_&_nc_ohc=VuByPF3P5RAQ7kNvwFM7JbA&_nc_oc=AdmX0SCrDPmGUwgz3F28wfhBOUu3HPGkFEp2z0FRSZFwZ4JQ59jWGM2p4opTPKAh3i29QH3XQ5PsNMwtjsMOciiE&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=7asfPFHduX-Fmxi4HjZUJA&oh=00_AftIA-o8zvSCRpeE0yL8SbYn6cZFPEQX0L0OU-u_vU_KGw&oe=699CC4EB',
                        seen: true,
                    },
                    {
                        id: 5,
                        name: 'junig_eiu',
                        avatar: 'https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/632916147_933194199238107_2210264663328571662_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF6cV2Fh0yRZLTe1sYg11RLSNbckNccLzdI1tyQ1xwvNzopI1cGQXpp5GQtPzF8WKWKy62a3mN0ubzs32b8TL1_&_nc_ohc=VuByPF3P5RAQ7kNvwFM7JbA&_nc_oc=AdmX0SCrDPmGUwgz3F28wfhBOUu3HPGkFEp2z0FRSZFwZ4JQ59jWGM2p4opTPKAh3i29QH3XQ5PsNMwtjsMOciiE&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=7asfPFHduX-Fmxi4HjZUJA&oh=00_AftIA-o8zvSCRpeE0yL8SbYn6cZFPEQX0L0OU-u_vU_KGw&oe=699CC4EB',
                        seen: true,
                    },
                    {
                        id: 6,
                        name: 'junig_eiu',
                        avatar: 'https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/632916147_933194199238107_2210264663328571662_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF6cV2Fh0yRZLTe1sYg11RLSNbckNccLzdI1tyQ1xwvNzopI1cGQXpp5GQtPzF8WKWKy62a3mN0ubzs32b8TL1_&_nc_ohc=VuByPF3P5RAQ7kNvwFM7JbA&_nc_oc=AdmX0SCrDPmGUwgz3F28wfhBOUu3HPGkFEp2z0FRSZFwZ4JQ59jWGM2p4opTPKAh3i29QH3XQ5PsNMwtjsMOciiE&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=7asfPFHduX-Fmxi4HjZUJA&oh=00_AftIA-o8zvSCRpeE0yL8SbYn6cZFPEQX0L0OU-u_vU_KGw&oe=699CC4EB',
                        seen: true,
                    },
                    {
                        id: 7,
                        name: 'junig_eiu',
                        avatar: 'https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/632916147_933194199238107_2210264663328571662_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF6cV2Fh0yRZLTe1sYg11RLSNbckNccLzdI1tyQ1xwvNzopI1cGQXpp5GQtPzF8WKWKy62a3mN0ubzs32b8TL1_&_nc_ohc=VuByPF3P5RAQ7kNvwFM7JbA&_nc_oc=AdmX0SCrDPmGUwgz3F28wfhBOUu3HPGkFEp2z0FRSZFwZ4JQ59jWGM2p4opTPKAh3i29QH3XQ5PsNMwtjsMOciiE&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=7asfPFHduX-Fmxi4HjZUJA&oh=00_AftIA-o8zvSCRpeE0yL8SbYn6cZFPEQX0L0OU-u_vU_KGw&oe=699CC4EB',
                        seen: true,
                    },
                    {
                        id: 8,
                        name: 'junig_eiu',
                        avatar: 'https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/632916147_933194199238107_2210264663328571662_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF6cV2Fh0yRZLTe1sYg11RLSNbckNccLzdI1tyQ1xwvNzopI1cGQXpp5GQtPzF8WKWKy62a3mN0ubzs32b8TL1_&_nc_ohc=VuByPF3P5RAQ7kNvwFM7JbA&_nc_oc=AdmX0SCrDPmGUwgz3F28wfhBOUu3HPGkFEp2z0FRSZFwZ4JQ59jWGM2p4opTPKAh3i29QH3XQ5PsNMwtjsMOciiE&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=7asfPFHduX-Fmxi4HjZUJA&oh=00_AftIA-o8zvSCRpeE0yL8SbYn6cZFPEQX0L0OU-u_vU_KGw&oe=699CC4EB',
                        seen: true,
                    },
                    {
                        id: 9,
                        name: 'junig_eiu',
                        avatar: 'https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/632916147_933194199238107_2210264663328571662_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF6cV2Fh0yRZLTe1sYg11RLSNbckNccLzdI1tyQ1xwvNzopI1cGQXpp5GQtPzF8WKWKy62a3mN0ubzs32b8TL1_&_nc_ohc=VuByPF3P5RAQ7kNvwFM7JbA&_nc_oc=AdmX0SCrDPmGUwgz3F28wfhBOUu3HPGkFEp2z0FRSZFwZ4JQ59jWGM2p4opTPKAh3i29QH3XQ5PsNMwtjsMOciiE&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=7asfPFHduX-Fmxi4HjZUJA&oh=00_AftIA-o8zvSCRpeE0yL8SbYn6cZFPEQX0L0OU-u_vU_KGw&oe=699CC4EB',
                        seen: true,
                    },
                    {
                        id: 10,
                        name: 'junig_eiu',
                        avatar: 'https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/632916147_933194199238107_2210264663328571662_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=100&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF6cV2Fh0yRZLTe1sYg11RLSNbckNccLzdI1tyQ1xwvNzopI1cGQXpp5GQtPzF8WKWKy62a3mN0ubzs32b8TL1_&_nc_ohc=VuByPF3P5RAQ7kNvwFM7JbA&_nc_oc=AdmX0SCrDPmGUwgz3F28wfhBOUu3HPGkFEp2z0FRSZFwZ4JQ59jWGM2p4opTPKAh3i29QH3XQ5PsNMwtjsMOciiE&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=7asfPFHduX-Fmxi4HjZUJA&oh=00_AftIA-o8zvSCRpeE0yL8SbYn6cZFPEQX0L0OU-u_vU_KGw&oe=699CC4EB',
                        seen: true,
                    },
                ]}
                onOpenStory={(story) => console.log('Open story:', story)}
                onCreateStory={() => console.log('Create story')}
            />
        );
    };

    const createNewPost = async (formData) => {
        if (!text) {
            toast.error('Không được để trống nội dung...');
            return;
        }
        try {
            const data = formData || new FormData();
            data.append('content', text);
            const res = await PostServices.createPost(data);
            console.log('res', res);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>
            {form()}

            {openModal && (
                <Modal
                    setOpenModal={setOpenModal}
                    text={text}
                    setText={setText}
                    attachment={attachment}
                    setAttachment={setAttachment}
                    user={user}
                    theme={theme}
                    createNewPost={createNewPost}
                />
            )}

            {posts.map((post) => (
                <Post key={post.id} post={post} currentUser={user} />
            ))}
        </div>
    );
}

export default Dashboard;
