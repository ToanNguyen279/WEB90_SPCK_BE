
import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import userRouter from "./router/router.user.js"
import courseRouter from "./router/router.course.js"
import requestRouter from "./router/router.request.js"
import feedbackRouter from "./router/router.feedback.js"
import categoryRouter from "./router/router.category.js"

const port = 8080

const hostname = "localhost"

const app = express()

app.use(cors());

app.use(express.json());

app.use("/user", userRouter)

app.use("/course", courseRouter)

app.use("/request", requestRouter)

app.use("/feedback", feedbackRouter)

app.use("/category", categoryRouter)


const uri =
    "mongodb+srv://toannguyen270999_db_user:Toannguyen123456XXX@spckweb90.zjqf6ea.mongodb.net/SPCK";

mongoose
    .connect(uri)
    .then((res) => {
        console.log("connected to database");
        app.listen(port, hostname, () => {
            console.log(`Server running at http://${hostname}:${port}/`);
        });
    })
    .catch((err) => {
        console.log(err);
    });
