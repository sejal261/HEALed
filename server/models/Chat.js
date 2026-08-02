import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  messages: [
    {
      sender: String,
      text: String,
      media: {
        type: { type: String, enum: ['image', 'video', 'none'], default: 'none' },
        url: String,
        title: String
      },
      time: { type: Date, default: Date.now },
    },
  ],
}, { timestamps: true });

export default mongoose.model("Chat", chatSchema);
