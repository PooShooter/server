import { Router } from "express";
import * as teacher from "../controller/teacher.controller.js";

const router = Router()

router.post("/", teacher.addTeacher)
router.post("/many", teacher.addManyTeachers)
router.get("/", teacher.getAllTeachers)
router.get("/length/:length", teacher.getTeacher)
router.get("/id/:id", teacher.getTeacherById)
router.get("/nim/", teacher.getTeacherByNip)
router.put("/update/:id", teacher.updateTeacher)
router.delete("/delete/:id", teacher.deleteTeacher)
router.delete("/delete/many", teacher.deleteMultipleTeachers)
router.delete("delete/:nim", teacher.deleteByNip)

export default router