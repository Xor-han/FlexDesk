import express from "express";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { getById} from "@/controllers/users.controller";

const router: express.Router = express.Router();

router.get("/me/:id", getById, authMiddleware);

export default router

