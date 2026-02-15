import { useState } from "react";
import defaultAvatar from "../../assets/images/default-avatar.png";
import styles from "./UserCard.module.css";
import { formatImageSrc } from "../../utils/formatImage";

const UserCard = ({ user }) => {
  if (!user) return null;

  const [showFullBio, setShowFullBio] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const avatarSrc = formatImageSrc(user.avatar, API_URL) || defaultAvatar;

  return (
    <div className={styles.userCard}>
      <header className={styles.header}>
        <img
          src={avatarSrc}
          alt="avatar"
          className={styles.avatar}
          onError={(e) => {
            e.target.src = defaultAvatar;
          }}
        />

        <div className={styles.info}>
          <div className={styles.top}>
            <p className={styles.username}>{user.username}</p>
          </div>

          <ul className={styles.stats}>
            <li>
              <strong>{user.postsCount || 0}</strong> posts
            </li>
            <li>
              <strong>{user.followers?.length || 0}</strong> followers
            </li>
            <li>
              <strong>{user.following?.length || 0}</strong> following
            </li>
          </ul>

          {user.bio && (
            <p className={styles.bio}>
              {showFullBio ? user.bio : user.bio.slice(0, 120)}
              {user.bio.length > 120 && (
                <span
                  className={styles.more}
                  onClick={() => setShowFullBio(!showFullBio)}
                >
                  {showFullBio ? " show less" : " ...more"}
                </span>
              )}
            </p>
          )}

          {user.website && (
            <a
              href={
                user.website.startsWith("http")
                  ? user.website
                  : `https://${user.website}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className={styles.website}
            >
              {user.website}
            </a>
          )}
        </div>
      </header>
    </div>
  );
};

export default UserCard;
