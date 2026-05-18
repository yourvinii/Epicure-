import { Router } from "express";
import { signIn, signOut, signup } from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.route("/signup").post(signup);
authRouter.route("/signin").post(signIn);
authRouter.route("/singout").get(signOut);

export default authRouter;
