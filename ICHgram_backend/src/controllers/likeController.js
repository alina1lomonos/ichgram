import Like from "../models/likeModel.js";
import Post from "../models/postModel.js";
import Notification from "../models/notificationModel.js";

export const toggleLike = async (req, res) => {
  try {
    const userId = req.userId;
    const postId = req.params.postId;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const existingLike = await Like.findOne({
      user: userId,
      post: postId,
    });

    if (existingLike) {
      await existingLike.deleteOne();

      return res.json({ message: "Like removed" });
    }

    await Like.create({
      user: userId,
      post: postId,
    });

    if (post.author.toString() !== userId) {
      await Notification.create({
        recipient: post.author,
        sender: userId,
        type: "like",
        post: postId,
      });
    }

    const count = await Like.countDocuments({ post: postId });
    const isLiked = !!(await Like.findOne({ user: userId, post: postId }));

    res.json({ count, isLiked });

    res.status(201).json({ message: "Post liked" });
  } catch (error) {
    res.status(500).json({ message: "Like error" });
  }
};

export const getPostLikes = async (req, res) => {
  try {
    const likes = await Like.find({
      post: req.params.postId,
    }).populate("user", "username avatar");

    res.json(likes);
  } catch (error) {
    res.status(500).json({ message: "Get likes error" });
  }
};
