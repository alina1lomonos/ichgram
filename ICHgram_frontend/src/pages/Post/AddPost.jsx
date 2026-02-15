import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPostThunk } from "../../features/post/postThunks";
import styles from "./Post.module.css";

import addImageIcon from "../../assets/icons/addImage_btn.svg";
import emojiIcon from "../../assets/icons/smile.svg";
import defaultAvatar from "../../assets/images/default-avatar.png";

const AddPost = ({ onClose }) => {
  const dispatch = useDispatch();
  const fileRef = useRef(null);

  const { user } = useSelector((state) => state.auth);

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [description, setDescription] = useState("");

  const handleImageClick = () => {
    fileRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!imageFile) {
      alert("Please select an image first");
      return;
    }

    const formData = new FormData();

    formData.append("image", imageFile);

    formData.append("description", description);

    try {
      await dispatch(createPostThunk(formData)).unwrap();

      setImageFile(null);
      setPreview(null);
      setDescription("");
      if (onClose) onClose();

      alert("Post created successfully!");
    } catch (err) {
      console.error("Failed to create post:", err);
      alert(err || "Error creating post");
    }
  };

  /*const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!preview) {
      fileRef.current.click();
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!imageFile) return;

    const data = new FormData();
    formData.append("image", fileInput.files[0]);
    formData.append("description", description);

    try {
      await dispatch(createPostThunk(formData)).unwrap();
      setImageFile(null);
      setPreview(null);
      setDescription("");
      onClose();
    } catch (err) {
      console.error("Failed to create post:", err);
    }
  };*/

  return (
    <div className={styles.modal}>
      {/* HEADER */}
      <div className={styles.head}>
        <p className={styles.header}>Create new post</p>
        <button
          onClick={handleSubmit}
          disabled={!imageFile}
          className={styles.share}
        >
          Share
        </button>
      </div>

      <div className={styles.addBody}>
        {/* LEFT */}
        <div className={styles.left} onClick={handleImageClick}>
          {preview ? (
            <img src={preview} alt="preview" />
          ) : (
            <img className={styles.addImageIcon} src={addImageIcon} alt="add" />
          )}

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageChange}
          />
        </div>

        {/* RIGHT */}
        <div className={styles.right}>
          <div className={styles.user}>
            <img
              src={user?.avatar || defaultAvatar}
              alt="avatar"
              className={styles.avatar}
            />
            <span>{user?.username}</span>
          </div>
          <div className={styles.text}>
            <textarea
              placeholder="Write a caption..."
              value={description}
              maxLength={2200}
              onChange={(e) => setDescription(e.target.value)}
            />
            <span>{description.length}/2200</span>

            <img
              className={styles.emoji}
              src={emojiIcon}
              alt="emoji"
              onClick={() => alert("Emoji picker подключается позже 🙂")}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPost;
