import CourseModel from "../model/model.course.js"

const getAllCourse = async (req, res) => {
    try {
        const course = await CourseModel.find({})

        res.send({
            status: 200,
            data: course,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

const getIdCourse = async (req, res) => {
    try {
        const { id } = req.params

        const course = await CourseModel.findById(id)

        if (!course) {
            return res.status(404).send({
                status: 404,
                data: [],
                message: "Course not found"
            })
        }

        res.send({
            status: 200,
            data: course,
            message: "Success"

        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

const editCourse = async (req, res) => {
    try {
        const { id } = req.params
        const { student, pending } = req.body

        const course = await CourseModel.findById(id)

        if (!student) {
            course.pending = pending
            const updateCourse = await course.save()
            return res.send({
                status: 200,
                data: updateCourse,
                message: "Success"
            })
        }

        if (!pending) {
            course.student = student
            const updateCourse = await course.save()
            return res.send({
                status: 200,
                data: updateCourse,
                message: "Success"
            })
        }

        course.student = student
        course.pending = pending
        const updateCourse = await course.save()

        res.send({
            status: 200,
            data: updateCourse,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

const addComment = async (req, res) => {
    try {
        const { userId, username, content } = req.body;
        const course = await CourseModel.findById(req.params.id);

        if (!course) {
            res.status(404).send({
                message: "Course not found"
            });
            return;
        }

        const newComment = { userId, username, content };
        course.comments.push(newComment);
        await course.save();

        res.status(200).send({
            message: "Comment added successfully",
            data: course.comments
        });
    } catch (error) {
        res.status(500).send({
            message: error.message
        });
    }
};


const addReply = async (req, res) => {
    try {
        const { commentId } = req.params;
        const { userId, username, content } = req.body;

        const course = await CourseModel.findById(req.params.id);

        if (!course) {
            res.status(404).send({
                message: "Course not found"
            });
            return;
        }

        const comment = course.comments.id(commentId);
        if (!comment) {
            res.status(404).send({
                message: "Comment not found"
            });
            return;
        }

        comment.replies.push({ userId, username, content });
        await course.save();

        res.status(200).send({
            message: "Reply added successfully",
            data: comment.replies
        });
    } catch (error) {
        res.status(500).send({
            message: error.message
        });
    }
};


export { getAllCourse, getIdCourse, editCourse, addComment, addReply }