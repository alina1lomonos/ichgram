import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { formatImageSrc } from "../../../utils/formatImage";
import styles from "./Main.module.css";
import defaultAvatar from "../../../assets/images/default-avatar.png";
import checkAllIcon from "../../../assets/icons/okay_icon.svg";

import Like from "../../../components/Like/Like";
import Post from "../../../components/Post/Post";

const Main = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedPostId, setSelectedPostId] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await api.get("/posts");
        setPosts(shuffleArray(data));
      } catch (err) {
        console.error("Error fetching feed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <div className={styles.loader}>Loading feed...</div>;

  return (
    <div className={styles.feedContainer}>
      <main className={styles.feed}>
        <div className={styles.postsGrid}>
          {posts.map((post) => (
            <article key={post._id} className={styles.postCard}>
              <header className={styles.postHeader}>
                <img
                  src={
                    formatImageSrc(post.author?.avatar, API_URL) ||
                    defaultAvatar
                  }
                  alt="avatar"
                />
                <span className={styles.username}>
                  {post.author?.username || "user"}
                </span>
                <span className={styles.dot}>•</span>
                <span className={styles.time}>2 w.</span>
                <button className={styles.followBtn}>follow</button>
              </header>
              <div
                className={styles.imageWrapper}
                onClick={() => setSelectedPostId(post._id)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={formatImageSrc(post.image, API_URL)}
                  alt="post content"
                  className={styles.postImage}
                />
              </div>

              <footer className={styles.postFooter}>
                <div className={styles.actions}>
                  <Like
                    postId={post._id}
                    initialCount={post.likesCount}
                    initialIsLiked={post.isLiked}
                  />

                  <button
                    className={styles.actionBtn}
                    onClick={() => setSelectedPostId(post._id)}
                  >
                    🗨
                  </button>
                </div>

                <div className={styles.caption}>
                  <strong>{post.author?.username}</strong> {post.description}
                </div>

                <button
                  className={styles.viewComments}
                  onClick={() => setSelectedPostId(post._id)}
                >
                  View all comments
                </button>
              </footer>
            </article>
          ))}
        </div>

        <div className={styles.endMessage}>
          <div className={styles.checkAllIcon}>
            <img src={checkAllIcon} alt="checkAllIcon" />
          </div>
          <h3>You've seen all the updates</h3>
          <p>You have viewed all new publications</p>
        </div>
      </main>

      {selectedPostId && (
        <Post postId={selectedPostId} onClose={() => setSelectedPostId(null)} />
      )}
    </div>
  );
};

export default Main;
