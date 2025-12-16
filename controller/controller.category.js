import CategoryModel from "../model/model.category.js"

const getAllCategory = async (req, res) => {
    try {
        const data = await CategoryModel.find({})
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

export { getAllCategory }