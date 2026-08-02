import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        type: { type: String, enum: ["Walking", "Yoga", "Exercise"], required: true },
        duration: { type: Number, required: true }, // in minutes
        date: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);
