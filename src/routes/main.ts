import { Router } from "express";
import * as ApiController from "../controller/apiController";

export const mainRouter = Router();

mainRouter.get("/", ApiController.ping);
mainRouter.post("/register", ApiController.register);
mainRouter.post("/login", ApiController.login);
mainRouter.get("/list", ApiController.list);
