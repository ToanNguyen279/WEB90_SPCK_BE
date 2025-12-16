import RequestModel from "../model/model.request.js"

const getAllRequests = async (req, res) => {
    try {
        const data = await RequestModel.find({})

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

const newRequest = async (req, res) => {
    try {
        const newRequest = await RequestModel.insertOne(req.body)

        res.send({
            status: 200,
            data: newRequest,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

const deleteRequest = async (req, res) => {
    try {
        const { id } = req.params

        const deleteRequest = await RequestModel.findByIdAndDelete(id)

        if (!deleteRequest) {
            return res.status(404).send({
                status: 404,
                message: "Request not found",
            });
        }

        res.send({
            status: 200,
            message: "Deleted successfully",
            data: deleteRequest,
        });
    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

export { getAllRequests, newRequest, deleteRequest }