import mongoose from "mongoose";

const replySchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "Users" },
        username: { type: String },
        content: { type: String },
        createdAt: { type: Date, default: Date.now },
    },
    { _id: false }
);

const commentSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "Users", required: true },
        username: { type: String, required: true },
        content: { type: String, required: true },
        replies: [replySchema],
    },
    { timestamps: true }
);

export default commentSchema;