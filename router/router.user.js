import express from "express"
import { getAllUser, getUserById, loginUser, registerUser } from "../controller/controller.user.js"

const userRouter = express.Router()

userRouter.get("/", getAllUser)

userRouter.get("/:id", getUserById)

userRouter.post("/register", registerUser)

userRouter.post("/login", loginUser)

export default userRouter