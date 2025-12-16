import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    username: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, default: "student", enum: ["student", "admin", "instructor"] },
    apiKey: { type: String, default: null }
}, { timeStamp: true })

const UserModel = mongoose.model("Users", userSchema, "Users")

export default UserModel