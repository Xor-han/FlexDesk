import express from "express";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { getAll, getById, remove, create, update } from "@/controllers/bookings.controller";

const router: express.Router = express.Router();
router.use(authMiddleware);

router.get("/", getAll);
router.get("/:id", getById);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);

export default router

