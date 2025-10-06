import express from "express";
import { addpassword, getall, deletepassword } from "../controller/passwordcontroller.js";

const router = express.Router();

router.post("/", addpassword);           // POST to add
router.get("/all", getall);              // GET all passwords
router.delete("/:id", deletepassword);   // DELETE password

export default router;
