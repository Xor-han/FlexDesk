import express from "express";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { getAll, getById} from "@/controllers/spaces.controller";

const router: express.Router = express.Router();

router.use(authMiddleware);

router.get("/", getAll);
router.get("/:id", getById);

export default router

