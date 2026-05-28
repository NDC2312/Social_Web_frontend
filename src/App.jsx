import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Fragment, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import DefaultLayout from './layout/DefaultLayout';
import { useSelector } from 'react-redux';

import DefaultLayoutAdmin from './layout/Admin/index';
import { publicRoute, privateRoute } from './Routes';

import Cookies from 'js-cookie';
import { connectSocket, disconnectSocket } from './config/socket';
import { registerFriendSocketEvents, unregisterFriendSocketEvents } from './sockets/friend.socket';
function App() {
    const dark = useSelector((state) => state.theme?.theme);
    const user = useSelector((state) => state.user?.infoUser);

    useEffect(() => {
        const token = Cookies.get('accessToken');

        if (token && user?._id) {
            connectSocket();

            registerFriendSocketEvents();
        }

        if (!token || !user?._id) {
            unregisterFriendSocketEvents();
            disconnectSocket();
        }

        return () => {
            unregisterFriendSocketEvents();
        };
    }, [user?._id]);

    return (
        <Router>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme={dark ? 'dark' : 'light'}
            />

            <div className="app">
                <Routes>
                    {publicRoute.map((route, index) => {
                        let Layout = DefaultLayout;
                        const Page = route.component;
                        const ProtectedRoute = route.protected || Fragment;

                        if (route.layout) {
                            Layout = route.layout;
                        } else if (route.layout === null) {
                            Layout = Fragment;
                        }

                        return (
                            <Route
                                key={index}
                                path={route.path}
                                element={
                                    <Layout>
                                        <ProtectedRoute>
                                            <Page />
                                        </ProtectedRoute>
                                    </Layout>
                                }
                            >
                                {route.children?.map((child, childIndex) => {
                                    const ChildComponent = child.component;

                                    return <Route key={childIndex} path={child.path} element={<ChildComponent />} />;
                                })}
                            </Route>
                        );
                    })}

                    {privateRoute.map((route, index) => {
                        let Layout = DefaultLayoutAdmin;
                        const Page = route.component;

                        if (route.layout) {
                            Layout = route.layout;
                        } else if (route.layout === null) {
                            Layout = Fragment;
                        }

                        return (
                            <Route
                                key={index}
                                path={route.path}
                                element={
                                    <Layout>
                                        <Page />
                                    </Layout>
                                }
                            />
                        );
                    })}
                </Routes>
            </div>
        </Router>
    );
}

export default App;
