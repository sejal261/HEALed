import User from "../models/User.js";

export const updateProfile = async (req, res) => {
  const { age, weight, height } = req.body;
  try {
    const user = await User.findById(req.user.id);
    user.profile = { age, weight, height };
    await user.save();
    res.json({ msg: "Profile updated", profile: user.profile });
  } catch {
    res.status(500).json({ msg: "Server error" });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch {
    res.status(500).json({ msg: "Server error" });
  }
};
