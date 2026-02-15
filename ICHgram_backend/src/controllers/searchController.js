import User from "../models/userModel.js";
import Post from "../models/postModel.js";

export const searchUsers = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.json([]);
      //return res.status(400).json({ message: "Search query is required" });
    }

    const users = await User.find({
      $or: [
        { username: { $regex: query, $options: "i" } },
        { fullName: { $regex: query, $options: "i" } },
      ],
    }).select("username avatar fullName");

    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "User search error" });
  }
};

export const explorePosts = async (req, res) => {
  try {
    const posts = await Post.aggregate([{ $sample: { size: 50 } }]);

    const populatedPosts = await Post.populate(posts, {
      path: "author",
      select: "username avatar",
    });

    res.json(populatedPosts);
  } catch (error) {
    res.status(500).json({ message: "Explore error" });
  }
};
