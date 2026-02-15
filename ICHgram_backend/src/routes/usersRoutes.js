import { Router } from "express";
import User from "../models/userModel.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = Router();

router.put(
  "/profile",
  authMiddleware,
  upload.single("avatar"),
  async (req, res) => {
    try {
      const updates = {
        username: req.body.username,
        website: req.body.website,
        bio: req.body.bio,
      };

      if (req.file) {
        updates.avatar = `/uploads/${req.file.filename}`;
      }

      const user = await User.findByIdAndUpdate(
        req.user.id,
        updates,
        {
          new: true,
        }.select("-password"),
      );

      res.json(user);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Profile update failed" });
    }
  },
);

export default router;
