import { Request, Response } from "express";
import * as userService from "@/services/users.service";


export const getById = async (req: Request, res: Response) => {
  try {
    const user = await userService.getUserById(String(req.params.id));
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Erreur server", error });
  }
};