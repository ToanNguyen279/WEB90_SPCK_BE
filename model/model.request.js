import mongoose from "mongoose";

const requestSchema = mongoose.Schema({
    idStudent: { type: String, required: true },
    nameStudent: { type: String, required: true },
    idCourse: { type: String, required: true },
    titleCourse: { type: String, required: true },
    priceCourse: { type: Number, required: true }

})

const RequestModel = mongoose.model("Requests", requestSchema, "Requests")

export default RequestModel