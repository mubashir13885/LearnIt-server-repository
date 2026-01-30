const { create, listCourses, courseDetails, updateCourse, deleteCourse } = require('../controllers/courseController')
const upload = require('../middleware/multer')

const courseRouter = require('express').Router()


courseRouter.post("/create",upload.single("image"),create)
courseRouter.get("/courselist",listCourses)
courseRouter.get("/coursedetails/:courseId",courseDetails)
courseRouter.patch("/courseupdate/:courseId",upload.single('image'),updateCourse)
courseRouter.delete("/coursedelete/:courseId",deleteCourse)






module.exports=courseRouter