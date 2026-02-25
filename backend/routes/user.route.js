import express from "express";
import {
  getUsers,
  getUser,
  createUser,
  UpdatedUser,
  deleteUser,
  login,
  middleWare,
} from "../controllers/user.controllers.js";
const router = express.Router();

router.get("/", middleWare, getUsers);

router.get("/:id", getUser);

router.post("/", createUser);

router.put("/:id", UpdatedUser);

router.delete("/:id", deleteUser);

router.post("/login", login);

export default router;
