const { register, login, userProfile, userUpdate, userDelete, userLogout, getAllUsers } = require('../controllers/userController')
const adminAuth = require('../middleware/adminAuth')
const authMiddleware = require('../middleware/authMiddleware')

const userRouter = require('express').Router()


userRouter.post("/register",register)
userRouter.post("/login",login)
userRouter.get("/profile",authMiddleware,userProfile)
userRouter.patch("/update",authMiddleware,userUpdate)
userRouter.delete("/userdelete/:userId",authMiddleware,adminAuth,userDelete)
userRouter.post("/logout",userLogout)
userRouter.get("/all-users", authMiddleware,adminAuth, getAllUsers)


module.exports=userRouter