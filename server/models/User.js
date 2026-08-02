import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    phone: String,
    profile: {
      age: String,
      weight: String,
      height: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
