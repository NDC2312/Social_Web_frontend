//config
import config from '../config';
import Error from '../pages/Error';
import ProtectedRoute from '../components/ProtectedRoute';

import Home from '../pages/Home';
import Login from '../pages/Auth/login';
import Register from '../pages/Auth/register';

// layout
import DashboardLayout from '../layout/Dashboard';
import FriendLayout from '../layout/Friends/friend.layout';
import ProfileLayout from '../layout/ProfileLayout';

// dashboard
import Post from '../pages/Post/post';

// messenger
import Messenger from '../pages/Messenger';

// friend
import Friends from '../pages/Friends';
import Suggestion from '../pages/Friends/Suggestion';
import Accept from '../pages/Friends/Accept';
import ListFriends from '../pages/Friends/ListFriends';

// user
import ProfilePage from '../pages/User/ProfilePage';

// admin
import AdminDashboard from '../pages/Admin/Dashboard/dashboard.admin';
import AdminUsers from '../pages/Admin/Users/users.admin';
import AdminPosts from '../pages/Admin/Post/posts.admin';

const publicRoute = [
    { path: config.routes.home, component: Home, layout: null },
    { path: config.routes.login, component: Login, layout: null },
    { path: config.routes.register, component: Register, layout: null },
    { path: config.routes.post, component: Post },
    {
        path: config.routes.profile,
        component: ProfileLayout,
        layout: null,
        protected: ProtectedRoute,
    },
    {
        path: config.routes.friends,
        component: Friends,
        layout: FriendLayout,
        protected: ProtectedRoute,
        children: [
            {
                path: config.routes.friendsSuggest,
                component: Suggestion,
            },
            {
                path: config.routes.friendsAccept,
                component: Accept,
            },
            {
                path: config.routes.friendsList,
                component: ListFriends,
            },
        ],
    },

    {
        path: config.routes.dashboard,
        component: DashboardLayout,
        layout: null,
        protected: ProtectedRoute,
    },
    {
        path: config.routes.messenger,
        component: Messenger,
        layout: null,
        protected: ProtectedRoute,
    },
    { path: '*', component: Error, layout: null },

    // { path: config.routes.dashboard, component: Dashboard, layout:Dash },
];

const privateRoute = [
    { path: config.routes.admin, component: AdminDashboard },
    { path: config.routes.admin_users, component: AdminUsers },
    { path: config.routes.admin_posts, component: AdminPosts },
];

export { publicRoute, privateRoute };
