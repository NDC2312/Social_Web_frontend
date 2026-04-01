import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Fragment } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import DefaultLayout from "./layout/DefaultLayout";
import { useSelector } from "react-redux";

import DefaultLayoutAdmin from "./layout/Admin/index";
// import Forbidden from './components/403/forbidden';

import { publicRoute, privateRoute } from "./Routes";

function App() {
  const dark = useSelector((state) => state.theme?.theme);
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
        theme={dark ? "dark" : "light"}
        // transition={Bounce}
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
                  return (
                    <Route
                      key={childIndex}
                      path={child.path}
                      element={<ChildComponent />}
                    />
                  );
                })}
              </Route>
            );
          })}

          {/* private */}
          {privateRoute.map((route, index) => {
            let Layout = DefaultLayoutAdmin;
            const Page = route.component;
            // const ProtectedRoute = route.protected;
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
                    {/* <ProtectedRoute permission={route.permission}>
                                        </ProtectedRoute> */}
                  </Layout>
                }
              />
            );
          })}
          {/* <Route path="/403" element={<Forbidden />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
