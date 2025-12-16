import FeedbackModel from "../model/model.feedback.js"

const getAllFeedback = async (req, res) => {
    try {
        const data = await FeedbackModel.find({})

        res.send({
            status: 200,
            data: data,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

const newFeedback = async (req, res) => {
    try {
        const newFeedback = await FeedbackModel.insertOne(req.body)

        res.send({
            status: 200,
            data: newFeedback,
            message: "Success"
        })


    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

export { getAllFeedback, newFeedback }