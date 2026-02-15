import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import styles from "./Profile.module.css";
import UserCard from "../../components/UserCard/UserCard";
import Post from "../../components/Post/Post";

const UserProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [loading, setLoading] = useState(true);

  const getImageUrl = (path) => {
    if (!path) return defaultAvatar;
    if (path.startsWith("data:") || path.startsWith("http")) return path;

    const API_URL = (
      import.meta.env.VITE_API_URL || "http://localhost:3000"
    ).replace("/api", "");
    return `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const userRes = await api.get(`/users/${id}`);
        setUserData(userRes.data);

        const postsRes = await api.get(`/users/${id}/posts`);
        setUserPosts(postsRes.data);
      } catch (err) {
        console.error("Error loading user profile", err);
        if (err.response?.status === 404) navigate("/404");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUserData();
  }, [id, navigate]);

  if (loading) return <div className={styles.loading}>Loading profile...</div>;
  if (!userData) return <div className={styles.error}>User not found</div>;

  return (
    <div className={styles.profile}>
      <div className={styles.headerWrapper}>
        <UserCard user={userData} />

        <div className={styles.actionButtons}>
          <button className={styles.followBtn}>Follow</button>
          <button
            className={styles.messageBtn}
            onClick={() => navigate(`/messages/${id}`)}
          >
            Message
          </button>
        </div>
      </div>

      <section className={styles.posts}>
        {userPosts.length > 0 ? (
          userPosts.map((post) => (
            <img
              key={post._id}
              src={getImageUrl(post.image)}
              alt="post"
              className={styles.post}
              onClick={() => setSelectedPostId(post._id)}
            />
          ))
        ) : (
          <p className={styles.noPosts}>No posts yet</p>
        )}
      </section>

      {selectedPostId && (
        <Post postId={selectedPostId} onClose={() => setSelectedPostId(null)} />
      )}
    </div>
  );
};

export default UserProfile;
