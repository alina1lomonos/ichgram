import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProfileThunk } from "../../features/user/userThunks";
import defaultAvatar from "../../assets/images/default-avatar.png";
import styles from "./EditProfile.module.css";

const EditProfile = () => {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    username: "",
    website: "",
    bio: "",
  });

  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(defaultAvatar);

  const [successMessage, setSuccessMessage] = useState("");

  const avatarSrc = user?.avatar
    ? user.avatar.startsWith("data:image")
      ? user.avatar
      : user.avatar.startsWith("http")
        ? user.avatar
        : `${API_URL}${user.avatar.startsWith("/") ? "" : "/"}${user.avatar}`
    : defaultAvatar;

  useEffect(() => {
    if (!user) return;

    setFormData({
      username: user.username || "",
      website: user.website || "",
      bio: user.bio || "",
    });

    if (user.avatar) {
      const fullUrl = user.avatar.startsWith("http")
        ? user.avatar
        : `${API_URL}${user.avatar}`;
      setPreview(fullUrl);
    } else {
      setPreview(defaultAvatar);
    }
  }, [user, API_URL]);

  const handleChange = (e) => {
    setFormData((p) => ({
      ...p,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAvatar(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("id", user.id);
    data.append("username", formData.username);
    data.append("website", formData.website);
    data.append("bio", formData.bio);

    if (avatar) {
      data.append("avatar", avatar);
    }

    try {
      const updatedUser = await dispatch(updateProfileThunk(data)).unwrap();
      if (updatedUser.avatar) {
        setPreview(`${API_URL}${updatedUser.avatar}`);
      }
      setSuccessMessage("Profile updated successfully!");
      setAvatar(null);
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Edit profile</h2>

      {/* HEADER */}
      <div className={styles.profileHeader}>
        <div className={styles.userInfo}>
          <img src={preview} alt="Avatar" className={styles.avatar} />

          <div className={styles.headerInfo}>
            <p className={styles.usernameDisplay}>
              {formData.username || "Username"}
            </p>
            <p className={styles.aboutDisplay}>{formData.bio || "Your bio"}</p>
          </div>
        </div>
        <label className={styles.photoBtn}>
          New photo
          <input
            type="file"
            accept="image/*"
            placeholder="New photo"
            onChange={handleAvatarChange}
          />
        </label>
      </div>

      {/* FIELDS */}
      <div className={styles.field}>
        <label>Username</label>
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <label>Website</label>
        <input
          name="website"
          value={formData.website}
          onChange={handleChange}
        />

        <label>About</label>
        <div className={styles.textareaWrapper}>
          <textarea
            name="bio"
            maxLength={150}
            value={formData.bio}
            onChange={handleChange}
          />

          <span
            className={`${styles.counter} ${
              formData.bio.length === 150 ? styles.limit : ""
            }`}
          >
            {formData.bio.length} / 150
          </span>
        </div>
      </div>
      <button type="submit" className={styles.saveBtn}>
        Save
      </button>
      {successMessage && <p className={styles.success}>{successMessage}</p>}
    </form>
  );
};

export default EditProfile;
