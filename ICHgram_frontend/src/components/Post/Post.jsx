import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../../api/axios";
import Like from "../Like/Like";
import Comment from "../Comment/Comment";
import styles from "./Post.module.css";
import { formatImageSrc } from "../../utils/formatImage";

const Post = ({ postId, onClose }) => {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [likesData, setLikesData] = useState({ count: 0, isLiked: false });
  const [newComment, setNewComment] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const imageSrc = post ? formatImageSrc(post.image, API_URL) : "";

  const authorAvatar = post?.author
    ? formatImageSrc(post.author.avatar, API_URL)
    : defaultAvatar;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postRes, commentsRes, likesRes] = await Promise.all([
          api.get(`/posts/${postId}`),
          api.get(`/comments/${postId}`),
          api.get(`/likes/${postId}`),
        ]);
        setPost(postRes.data);
        setComments(commentsRes.data);
        setLikesData(likesRes.data);
      } catch (err) {
        console.error("Fetch post details error:", err);
      }
    };
    fetchData();
  }, [postId]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const { data } = await api.post(`/comments/${postId}`, {
        text: newComment,
      });
      setComments((prev) => [...prev, data]);
      setNewComment("");
    } catch (err) {
      console.error("Add comment error:", err);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains(styles.overlay)) onClose();
  };

  if (!post) return null;

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.imageSection}>
          <img src={imageSrc} alt="post" />
        </div>

        <div className={styles.contentSection}>
          <div className={styles.header}>
            <div className={styles.userInfo}>
              <img src={authorAvatar} alt="avatar" className={styles.avatar} />
              <strong>{post.author?.username}</strong>
            </div>
            <button className={styles.moreBtn}>•••</button>
          </div>

          <div className={styles.postInfo}>
            <div className={styles.postDescription}>
              <strong>{post.author?.username}</strong> {post.description}
            </div>

            <div className={styles.comments}>
              {comments.map((c) => (
                <Comment key={c._id} comment={c} />
              ))}
            </div>

            <div className={styles.actions}>
              <Like
                postId={postId}
                initialCount={likesData.count}
                initialIsLiked={likesData.isLiked}
              />
            </div>

            <form onSubmit={handleAddComment} className={styles.commentForm}>
              <input
                type="text"
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button type="submit">Send</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Post;
