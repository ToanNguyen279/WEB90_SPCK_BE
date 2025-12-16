import mongoose from "mongoose";

const categorySchema = mongoose.Schema({
    title: { type: String, required: true },
    courses: { type: Number, required: true },
    icon: { type: String, required: true }
}, { timestamps: true })

const CategoryModel = mongoose.model("Categories", categorySchema, "Categories")

export default CategoryModel