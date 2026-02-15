import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import styles from "./Profile.module.css";
import {
  getMyProfileThunk,
  getMyPostsThunk,
} from "../../features/user/userThunks";
import UserCard from "../../components/UserCard/UserCard";
import Post from "../../components/Post/Post";

const MyProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { profile, posts } = useSelector((state) => state.user);
  const [selectedPostId, setSelectedPostId] = useState(null);

  const getImageUrl = (path) => {
    if (!path) return defaultAvatar;
    if (path.startsWith("data:") || path.startsWith("http")) return path;

    const API_URL = (
      import.meta.env.VITE_API_URL || "http://localhost:3000"
    ).replace("/api", "");
    return `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  useEffect(() => {
    dispatch(getMyProfileThunk());
  }, [dispatch]);

  useEffect(() => {
    if (profile?._id) {
      dispatch(getMyPostsThunk(profile._id));
    }
  }, [profile?._id, dispatch]);

  if (!profile) return <div className={styles.loading}>Loading...</div>;

  return (
    <div className={styles.profile}>
      <div className={styles.headerWrapper}>
        <UserCard user={profile} />
        <button
          className={styles.editBtn}
          onClick={() => navigate("/profile/edit")}
        >
          Edit profile
        </button>
      </div>

      <section className={styles.posts}>
        {posts?.map((post) => (
          <img
            key={post._id}
            src={getImageUrl(post.image)}
            alt="post"
            className={styles.post}
            onClick={() => setSelectedPostId(post._id)}
          />
        ))}
      </section>

      {selectedPostId && (
        <Post postId={selectedPostId} onClose={() => setSelectedPostId(null)} />
      )}
    </div>
  );
};

export default MyProfile;
