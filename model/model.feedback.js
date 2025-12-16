import mongoose from "mongoose";

const feedbackSchema = mongoose.Schema({
    nameFeedback: { type: String, required: true },
    occupation: { type: String, required: true },
    content: { type: String, required: true }

}, { timestamps: true })

const FeedbackModel = mongoose.model("Feedbacks", feedbackSchema, "Feedbacks")

export default FeedbackModel