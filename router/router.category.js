import express from "express"
import { getAllCategory } from "../controller/controller.category.js"

const categoryRouter = express.Router()

categoryRouter.get("/", getAllCategory)

export default categoryRouter