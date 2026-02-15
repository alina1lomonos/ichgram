import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { formatImageSrc } from "../../../utils/formatImage";
import Post from "../../../components/Post/Post";
import styles from "./Interest.module.css";

const Search = () => {
  const [posts, setPosts] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  useEffect(() => {
    const fetchExplorePosts = async () => {
      try {
        const { data } = await api.get("/posts");

        const shuffled = [...data].sort(() => 0.5 - Math.random());

        const limitedPosts = shuffled.slice(0, 10);

        setPosts(limitedPosts);
      } catch (err) {
        console.error("Error loading explore posts", err);
      }
    };
    fetchExplorePosts();
  }, []);

  return (
    <div className={styles.exploreContainer}>
      <div className={styles.grid}>
        {posts.map((post, index) => {
          const isBig = index === 2 || index === 5;

          return (
            <div
              key={post._id}
              className={`${styles.item} ${isBig ? styles.big : ""}`}
              onClick={() => setSelectedPostId(post._id)}
            >
              <img
                src={formatImageSrc(post.image, API_URL)}
                alt="explore"
                className={styles.image}
              />
            </div>
          );
        })}
      </div>

      {selectedPostId && (
        <Post postId={selectedPostId} onClose={() => setSelectedPostId(null)} />
      )}
    </div>
  );
};

export default Search;
