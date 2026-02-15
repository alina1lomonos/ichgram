import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../../features/auth/authSlice";
import styles from "./Sidebar.module.css";
import logo from "../../../assets/icons/logo.svg";
import Search from "../../Search/Search";

import homeOutline from "../../../assets/icons/home.svg";
import homeFilled from "../../../assets/icons/home-active.svg";
import searchOutline from "../../../assets/icons/search.svg";
import searchFilled from "../../../assets/icons/search-active.svg";
import exploreOutline from "../../../assets/icons/explore.svg";
import exploreFilled from "../../../assets/icons/explore-active.svg";
import messagesOutline from "../../../assets/icons/messages.svg";
import messagesFilled from "../../../assets/icons/messages-active.svg";
import notificationsOutline from "../../../assets/icons/notifications.svg";
import notificationsFilled from "../../../assets/icons/notifications-active.svg";
import create from "../../../assets/icons/create.svg";

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <aside className={styles.sidebar}>
      <img className={styles.logo} src={logo} alt="App logo" />

      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? styles.linkActive : styles.link
          }
        >
          {({ isActive }) => (
            <>
              <img
                src={isActive ? homeFilled : homeOutline}
                alt="Home"
                className={styles.icon}
              />
              <span>Home</span>
            </>
          )}
        </NavLink>

        <div
          className={isSearchOpen ? styles.linkActive : styles.link}
          onClick={() => setIsSearchOpen(!isSearchOpen)}
        >
          <img
            src={isSearchOpen ? searchFilled : searchOutline}
            alt="Search"
            className={styles.icon}
          />
          <span>Search</span>
        </div>

        {isSearchOpen && <Search onClose={() => setIsSearchOpen(false)} />}

        <NavLink
          to="/explore"
          className={({ isActive }) =>
            isActive ? styles.linkActive : styles.link
          }
        >
          {({ isActive }) => (
            <>
              <img
                src={isActive ? exploreFilled : exploreOutline}
                alt="Explore"
                className={styles.icon}
              />
              <span>Explore</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/messages"
          className={({ isActive }) =>
            isActive ? styles.linkActive : styles.link
          }
        >
          {({ isActive }) => (
            <>
              <img
                src={isActive ? messagesFilled : messagesOutline}
                alt="Messages"
                className={styles.icon}
              />
              <span>Messages</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/notifications"
          className={({ isActive }) =>
            isActive ? styles.linkActive : styles.link
          }
        >
          {({ isActive }) => (
            <>
              <img
                src={isActive ? notificationsFilled : notificationsOutline}
                alt="Notifications"
                className={styles.icon}
              />
              <span>Notifications</span>
            </>
          )}
        </NavLink>

        <NavLink to="/create" className={styles.link}>
          <img src={create} alt="Create" className={styles.icon} />
          <span>Create</span>
        </NavLink>

        <NavLink to="/profile" className={styles.link}>
          <span>Profile</span>
        </NavLink>
      </nav>

      {/* LOGOUT */}
      <div className={styles.logout} onClick={handleLogout}>
        <span>Log out</span>
      </div>
    </aside>
  );
};

export default Sidebar;
