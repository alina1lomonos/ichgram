import Follow from "../models/followModel.js";
import User from "../models/userModel.js";
import Notification from "../models/notificationModel.js";

export const followUser = async (req, res) => {
  try {
    const followerId = req.userId;
    const followingId = req.params.userId;

    if (followerId === followingId) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }

    const userExists = await User.findById(followingId);
    if (!userExists) {
      return res.status(404).json({ message: "User not found" });
    }

    await Follow.create({
      follower: followerId,
      following: followingId,
    });

    await Notification.create({
      recipient: followingId,
      sender: followerId,
      type: "follow",
    });

    res.status(201).json({ message: "Successfully followed" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Already following this user" });
    }
    res.status(500).json({ message: "Follow error" });
  }
};

export const unfollowUser = async (req, res) => {
  try {
    const result = await Follow.findOneAndDelete({
      follower: req.userId,
      following: req.params.userId,
    });

    if (!result) {
      return res
        .status(400)
        .json({ message: "You are not following this user" });
    }

    res.json({ message: "Successfully unfollowed" });
  } catch (error) {
    res.status(500).json({ message: "Unfollow error" });
  }
};

export const getFollowers = async (req, res) => {
  try {
    const followers = await Follow.find({
      following: req.params.userId,
    }).populate("follower", "username avatar name");

    res.json(followers);
  } catch (error) {
    res.status(500).json({ message: "Get followers error" });
  }
};

export const getFollowing = async (req, res) => {
  try {
    const following = await Follow.find({
      follower: req.params.userId,
    }).populate("following", "username avatar name");

    res.json(following);
  } catch (error) {
    res.status(500).json({ message: "Get following error" });
  }
};
