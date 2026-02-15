import { useState, useEffect } from "react";
import api from "../../api/axios";

const Like = ({ postId, initialCount, initialIsLiked }) => {
  const [likesCount, setLikesCount] = useState(initialCount || 0);
  const [isLiked, setIsLiked] = useState(initialIsLiked || false);

  useEffect(() => {
    setLikesCount(initialCount);
    setIsLiked(initialIsLiked);
  }, [initialCount, initialIsLiked]);

  const handleLike = async () => {
    try {
      const { data } = await api.post(`/likes/${postId}`);
      setLikesCount(data.count);
      setIsLiked(data.isLiked);
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  return (
    <div>
      <button
        onClick={handleLike}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "1.5rem",
        }}
      >
        {isLiked ? "❤️" : "🤍"}
      </button>
      <span style={{ fontWeight: "bold", marginLeft: "8px" }}>
        {likesCount} likes
      </span>
    </div>
  );
};

export default Like;
