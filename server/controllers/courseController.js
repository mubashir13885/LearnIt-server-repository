const courseModel = require("../model/courseModel");

const uploadToCloudinary = require("../utilities/imageUpload");


const create = async (req, res) => {
    try {

        const { title, description, duration, price,category } = req.body
        console.log(req.body,"req.body");
        

        if (!title || !description || !duration || !price || !category) {
            return res.status(400).json({ error: "All fields are required" })
        }
        if (!req.file) {
            return res.status(400).json({ error: 'image not found' })
        }

        const cloudinaryRes = await uploadToCloudinary(req.file.path)
        console.log(cloudinaryRes, "image uploaded by cloudianary");

        const newCourse = new courseModel({
            title, description, duration, price, image: cloudinaryRes ,category
        })

        let savedCourse = await newCourse.save()
        if (savedCourse) {
            return res.status(200).json({ message: "Course added", savedCourse })
        }

    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })

    }
}

const listCourses = async (req, res) => {
    try {
        const { category, search } = req.query;
        let query = {};

        // Filter by Category (Exact match)
        if (category) {
            query.category = category;
            console.log("Category received by backend:", `"${category}"`);
        }

        // Search by Title (Partial match, case-insensitive)
        if (search) {
            query.title = { $regex: search, $options: "i" };
        }

        const courseList = await courseModel.find(query);

        res.status(200).json(courseList);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const courseDetails = async (req, res) => {
    try {
        const { courseId } = req.params;

        const courseDetails = await courseModel.findById(courseId )
        if (!courseDetails) {
            return res.status(400).json({ error: "Course not found" })
        }
        return res.status(200).json(courseDetails)
    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}

const updateCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { title, description, duration, price,category } = req.body
        let imageUrl;

        let isCouseExist = await courseModel.findById(courseId)

        if (!isCouseExist) {
            return res.status(400).json({ error: "Course Not found" })
        }
        if (req.file) {
            const cloudinaryRes = await uploadToCloudinary(req.file.path)
            imageUrl = cloudinaryRes
        }

        const updatedCourse = await courseModel.findByIdAndUpdate(courseId, { title, description, duration, price, category, image:imageUrl }, { new: true })
        res.status(200).json({ messge: 'Course Updated', updatedCourse })

    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}

const deleteCourse = async (req, res) => {
    try {
        const { courseId } = req.params
        const deleteCourse = await courseModel.findByIdAndDelete(courseId)
        if (!deleteCourse) {
            return res.status(400).json({ error: "Course Not found" })
        }
        res.status(200).json({ messsage: "Course deleted" })
    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}
module.exports={
    create,
    listCourses,
    courseDetails,
    updateCourse,
    deleteCourse
}