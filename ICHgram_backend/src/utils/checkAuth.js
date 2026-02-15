import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

export const checkAuth = (req, res, next) => {
  try {
    const token = (req.headers.authorization || "").replace(/Bearer\s?/, "");

    if (!token) {
      return res
        .status(403)
        .json({ message: "Нет доступа (токен не передан)" });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    req.userId = decoded._id;

    next();
  } catch (error) {
    console.log("JWT Verify Error:", error);
    return res.status(403).json({ message: "Нет доступа (неверный токен)" });
  }
};
