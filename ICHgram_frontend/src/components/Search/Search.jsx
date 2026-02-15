import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import styles from "./Search.module.css";
import defaultAvatar from "../../assets/images/default-avatar.png";
import closeBtn from "../../assets/icons/close_btn.svg";

const Search = ({ onClose }) => {
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:3000"
  ).replace("/api", "");

  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        if (typeof onClose === "function") {
          onClose();
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.trim()) {
        fetchUsers();
      } else {
        setUsers([]);
      }
    }, 400);
    return () => clearTimeout(delay);
  }, [query]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/users/search?query=${query}`);
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Search error:", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUserClick = (id) => {
    navigate(`/users/${id}`);
    if (typeof onClose === "function") onClose();
  };

  return (
    <>
      <div className={styles.searchSidePanel} ref={searchRef}>
        <div className={styles.panelContent}>
          <h2 className={styles.title}>Search</h2>

          <div className={styles.inputWrapper}>
            <input
              type="text"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={styles.searchInput}
              autoFocus
            />
            {query && (
              <button className={styles.clearBtn} onClick={() => setQuery("")}>
                ✕
              </button>
            )}
          </div>

          <div className={styles.resultsList}>
            {loading && <p className={styles.infoText}>Searching...</p>}

            {!loading && users.length === 0 && query.trim() !== "" && (
              <p className={styles.infoText}>No results found.</p>
            )}

            {users.map((user) => {
              const avatarSrc = user.avatar
                ? user.avatar.startsWith("data:image") ||
                  user.avatar.startsWith("http")
                  ? user.avatar
                  : `${API_URL}/${user.avatar.replace(/^\//, "")}`
                : defaultAvatar;

              return (
                <div
                  key={user._id}
                  className={styles.userItem}
                  onClick={() => handleUserClick(user._id)}
                >
                  <img
                    src={avatarSrc}
                    alt={user.username}
                    className={styles.avatar}
                    onError={(e) => {
                      e.target.src = defaultAvatar;
                    }}
                  />
                  <div className={styles.userNames}>
                    <span className={styles.username}>{user.username}</span>
                    <span className={styles.fullName}>
                      {user.fullName || ""}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Search;
