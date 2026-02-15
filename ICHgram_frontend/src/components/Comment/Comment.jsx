import styles from "./Comment.module.css";
import defaultAvatar from "../../assets/images/default-avatar.png";
import { formatImageSrc } from "../../utils/formatImage";

const CommentItem = ({ comment }) => {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  return (
    <div className={styles.comment}>
      <img
        src={formatImageSrc(comment.author?.avatar, API_URL) || defaultAvatar}
        alt="avatar"
        className={styles.commentAvatar}
      />
      <div className={styles.commentContent}>
        <p>
          <span className={styles.username}>{comment.author?.username}</span>
          {comment.text}
        </p>
        <span className={styles.date}>1w</span>{" "}
      </div>
    </div>
  );
};

export default CommentItem;
