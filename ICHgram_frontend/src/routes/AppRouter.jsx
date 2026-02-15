import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "../components/layout/Layout/Layout.jsx";

import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";

/* Auth pages */
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import ResetPassword from "../pages/Auth/ResetPassword";

/* Feed */
import Main from "../pages/Feed/Main/Main.jsx";
import Interest from "../pages/Feed/Interest/Interest.jsx";
import Notifications from "../components/Notifications/Notifications.jsx";

/* Profile */
import MyProfile from "../pages/Profile/MyProfile";
import UserProfile from "../pages/Profile/UserProfile";
import EditProfile from "../pages/Profile/EditProfile";

/* Posts */
import AddPost from "../pages/Post/AddPost";
import EditPost from "../pages/Post/EditPost";
import SinglePost from "../pages/Post/SinglePost";

/* Messages */
import Messages from "../pages/Messages/Messages";

/* 404 */
import NotFound from "../pages/NotFound/NotFound.jsx";

const AppRouter = () => {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* PRIVATE ROUTES */}
      <Route element={<PrivateRoute />}>
        <Route element={<Layout />}>
          {/* Feed */}
          <Route path="/" element={<Main />} />
          <Route path="/explore" element={<Interest />} />
          <Route path="/notifications" element={<Notifications />} />

          {/* Profile */}
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/profile/edit" element={<EditProfile />} />
          <Route path="/users/:id" element={<UserProfile />} />

          {/* Posts */}
          <Route path="/posts/:id" element={<SinglePost />} />
          <Route path="/posts/add" element={<AddPost />} />
          <Route path="/posts/:id/edit" element={<EditPost />} />
          <Route path="/create" element={<Navigate to="/posts/add" />} />

          {/* Messages */}
          <Route path="/messages" element={<Messages />} />
          <Route path="/messages/:userId" element={<Messages />} />

          {/* NOT FOUND */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRouter;
