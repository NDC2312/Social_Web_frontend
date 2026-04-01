import { Avatar } from '@mui/material';

function GroupAvatar({ members = [] }) {
    const users = (members || []).map((m) => m?.user).filter(Boolean);
    const count = users.length;

    // <=2: chồng avatar
    if (count <= 2) {
        return (
            <div className="relative flex items-center">
                {users.slice(0, 2).map((u, i) => (
                    <Avatar
                        key={u?._id || i}
                        src={u?.avatar}
                        alt="avatar"
                        sx={{
                            width: 40,
                            height: 40,
                            border: '2px solid white',
                            boxSizing: 'border-box',
                            position: 'relative',
                            left: `${i * -10}px`,
                            zIndex: 10 - i,
                            '& img': { objectFit: 'cover' },
                        }}
                    />
                ))}
            </div>
        );
    }

    // >=3: grid 2x2
    // Rule: 3 -> 3 avatar (avatar 3 nằm giữa hàng dưới)
    // 4 -> 4 avatar
    // 5+ -> 3 avatar + +N
    const showUsers = count >= 5 ? users.slice(0, 3) : users.slice(0, 4);
    const remain = count - 3;
    // console.log('showUsers', showUsers);
    const Cell = ({ children, span2 = false }) => (
        <div className={`flex items-center justify-center ${span2 ? 'col-span-2' : ''}`}>{children}</div>
    );

    const avatarSx = {
        width: 20,
        height: 20,
        border: '1px solid white',
        '& img': { objectFit: 'cover' },
    };

    return (
        <div style={{ width: 44, height: 44 }} className="grid grid-cols-2 grid-rows-2 gap-[4px]">
            {/* avatar 1 */}
            <Cell>
                <Avatar src={showUsers[0]?.avatar} alt="avatar" sx={avatarSx} />
            </Cell>

            {/* avatar 2 */}
            <Cell>
                <Avatar src={showUsers[1]?.avatar} alt="avatar" sx={avatarSx} />
            </Cell>

            {/* CASE 3: avatar 3 span 2 cột để nằm giữa */}
            {count === 3 ? (
                <Cell span2>
                    <Avatar src={showUsers[2]?.avatar} alt="avatar" sx={avatarSx} />
                </Cell>
            ) : (
                <>
                    {/* avatar 3 (bình thường) */}
                    <Cell>
                        <Avatar src={showUsers[2]?.avatar} alt="avatar" sx={avatarSx} />
                    </Cell>

                    {/* ô cuối: avatar 4 hoặc +N */}
                    <Cell>
                        {count === 4 ? (
                            <Avatar src={showUsers[3]?.avatar} alt="avatar" sx={avatarSx} />
                        ) : (
                            <div
                                className="flex items-center justify-center font-bold text-xs"
                                style={{
                                    width: 20,
                                    height: 20,
                                    borderRadius: '50%',
                                    border: '1px solid white',
                                    background: '#e4e6eb',
                                    color: '#333',
                                }}
                            >
                                +{remain}
                            </div>
                        )}
                    </Cell>
                </>
            )}
        </div>
    );
}

export default GroupAvatar;
