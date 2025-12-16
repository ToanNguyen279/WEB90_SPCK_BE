import express from "express"
import { addComment, addReply, editCourse, getAllCourse, getIdCourse } from "../controller/controller.course.js"

const courseRouter = express.Router()

courseRouter.get("/", getAllCourse)

courseRouter.get("/:id", getIdCourse)

courseRouter.post("/:id", editCourse)

courseRouter.post("/:id/comment", addComment)

courseRouter.post("/:id/comment/:commentId/reply", addReply)

export default courseRouter