import styles from "./Post.module.css";

const EditPost = () => {
  return (
    <div className={styles.modal}>
      <h2>Edit post</h2>
      <textarea />
      <button>Save</button>
    </div>
  );
};

export default EditPost;
