//config
import config from '../config';
import Error from '../pages/Error';
import ProtectedRoute from '../components/ProtectedRoute';

import Home from '../pages/Home';
import Login from '../pages/Auth/login';
import Register from '../pages/Auth/register';

// layout
import DashboardLayout from '../layout/Dashboard';
import ProfileLayout from '../layout/ProfileLayout';

// dashboard
import DashboardPage from '../pages/Dashboard';
// messenger
import MessengerLayout from '../layout/Messenger/MessengerLayout';
import Messenger from '../pages/Messenger/Messenger';

// friend
import Friends from '../pages/Friends/FriendsPage';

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
    {
        path: config.routes.profile,
        component: ProfileLayout,
        layout: null,
        protected: ProtectedRoute,
    },
    {
        path: config.routes.friends,
        component: Friends,
        layout: DashboardLayout,
        protected: ProtectedRoute,
    },

    {
        path: config.routes.dashboard,
        component: DashboardPage,
        layout: DashboardLayout,
        protected: ProtectedRoute,
    },
    {
        path: config.routes.messenger,
        component: Messenger,
        layout: MessengerLayout,
        protected: ProtectedRoute,
    },
    { path: '*', component: Error, layout: null },
];

const privateRoute = [
    { path: config.routes.admin, component: AdminDashboard },
    { path: config.routes.admin_users, component: AdminUsers },
    { path: config.routes.admin_posts, component: AdminPosts },
];

export { publicRoute, privateRoute };
