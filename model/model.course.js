import mongoose from "mongoose";

import commentSchema from "./model.comment.js";

const courseSchema = new mongoose.Schema(
    {
        author: String,
        title: String,
        duration: String,
        student: [{ type: mongoose.Schema.Types.ObjectId, ref: "Users", default: [] }],
        pending: [{ type: mongoose.Schema.Types.ObjectId, ref: "Users", default: [] }],
        numberOfStudent: Number,
        cate: String,
        originalPrice: Number,
        discountPrice: Number,
        image: String,

        contentDetail: [
            {
                titleSection: String,
                lesson: [
                    {
                        lessonTitle: String,
                        videoURL: String,
                        contentTitle: String,
                        quiz: [
                            {
                                quizTitle: String,
                                options: [
                                    {
                                        optionTitle: String,
                                        isCorrect: Boolean
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ],

        content: {
            courseDescription: String,
            certification: String,
            learningOutcomes: [String],
            features: [String],
            targetAudiences: [String],
            requirements: [String]
        },

        comments: [commentSchema]
    },
    { timestamps: true }
);

const CourseModel = mongoose.model("Courses", courseSchema, "Courses");


export default CourseModel