import mongoose from "mongoose";
import User from "../models/userModel.js";
import Post from "../models/postModel.js";

export const checkUsername = async (req, res) => {
  try {
    const { username } = req.query;
    const user = await User.findOne({ username });

    res.json({ available: !user });
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера при проверке имени" });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    console.error("DETAILED ERROR:", error);
    res.status(500).json({ message: "Error fetching profile" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { username, website, bio } = req.body;
    const updates = {};

    if (username) updates.username = username;
    if (website) updates.website = website;
    if (bio) updates.bio = bio;

    if (req.file) {
      updates.avatar = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true },
    ).select("-password");

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: "Profile update error" });
  }
};

export const getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.params.id })
      .populate("author", "username avatar fullName")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    console.error("GET USER POSTS ERROR:", error);
    res.status(500).json({ message: "Error fetching user posts" });
  }
};

export const followUser = async (req, res) => {
  const currentUserId = req.user.id;
  const targetUserId = req.params.id;

  if (currentUserId === targetUserId) {
    return res.status(400).json({ message: "You can't follow yourself" });
  }

  await User.findByIdAndUpdate(targetUserId, {
    $addToSet: { followers: currentUserId },
  });

  await User.findByIdAndUpdate(currentUserId, {
    $addToSet: { following: targetUserId },
  });

  res.json({ message: "Followed" });
};

export const unfollowUser = async (req, res) => {
  const currentUserId = req.user.id;
  const targetUserId = req.params.id;

  await User.findByIdAndUpdate(targetUserId, {
    $pull: { followers: currentUserId },
  });

  await User.findByIdAndUpdate(currentUserId, {
    $pull: { following: targetUserId },
  });

  res.json({ message: "Unfollowed" });
};

export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password")
      .populate("followers", "_id")
      .populate("following", "_id");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const searchUsers = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) return res.json([]);

    const users = await User.find({
      username: { $regex: query, $options: "i" },
    })
      .select("username avatar")
      .limit(10);

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Search error" });
  }
};
