import express from "express"
import { deleteRequest, getAllRequests, newRequest } from "../controller/controller.request.js"

const requestRouter = express.Router()

requestRouter.get("/", getAllRequests)

requestRouter.post("/", newRequest)

requestRouter.delete("/:id", deleteRequest)



export default requestRouter