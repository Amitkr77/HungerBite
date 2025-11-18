import express from 'express';
import { loginUser,registerUser,getUserById } from '../controllers/userController.js';
const userRouter = express.Router();

userRouter.post("/register",registerUser);
userRouter.post("/login",loginUser);
// Route to get user by ID
userRouter.get("/:userId", getUserById);

export default userRouter;