import express from "express"
import { getAllFeedback, newFeedback } from "../controller/controller.feedback.js"

const feedbackRouter = express.Router()

feedbackRouter.get("/", getAllFeedback)

feedbackRouter.post("/", newFeedback)

export default feedbackRouter