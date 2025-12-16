import UserModel from "../model/model.user.js"
import { v4 as uuidv4 } from "uuid"
import bcrypt from "bcrypt"


const getAllUser = async (req, res) => {
    try {
        const data = await UserModel.find({})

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

const getUserById = async (req, res) => {
    try {
        const { id } = req.params

        const user = await UserModel.findById(id)

        if (!user) {
            return res.status(404).send({
                status: 404,
                data: [],
                message: "User not found"
            })
        }

        res.send({
            status: 200,
            data: user,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

const registerUser = async (req, res) => {
    try {
        const { password, username } = req.body

        const checkExist = await UserModel.find({ username: username })

        if (checkExist.length !== 0) {
            return res.status(400).send({
                status: 400,
                data: {},
                message: "Username already exist"
            })
        }

        const hashPassword = bcrypt.hashSync(password, 10);

        const newUser = await UserModel.insertOne({
            ...req.body,
            password: hashPassword
        })

        res.send({
            status: 200,
            data: newUser,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body

        if (!username || !password) {
            return res.status(400).send({
                status: 400,
                message: "Username or password is invalid"
            })
        }

        const findUser = await UserModel.findOne({ username })

        if (!findUser) {
            return res.status(404).send({
                status: 404,
                message: "Username not found"
            })
        }

        const comparePassword = bcrypt.compareSync(password, findUser.password)

        if (!comparePassword) {
            return res.status(401).send({
                status: 401,
                message: "Password is invalid"
            })
        }

        const apiKey = `mern-$${findUser._id}$-$${username}$-$${uuidv4()}$`
        findUser.apiKey = apiKey
        await findUser.save()

        return res.status(200).send({
            status: 200,
            data: findUser,
            message: "Login success"
        })
    } catch (error) {
        res.status(500).send({
            status: 500,
            message: error.message
        })
    }
}


export { getAllUser, registerUser, loginUser, getUserById }