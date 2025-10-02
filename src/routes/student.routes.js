import { Router } from "express";
import * as student from "../controller/student.controller.js";

const router = Router()

router.post("/", student.addStudent)
router.post("/many", student.addManyStudents)
router.get("/", student.getAllStudents)
router.get("/length/:length", student.getStudent)
router.get("/id/:id", student.getStudentById)
router.get("/nim/", student.getStudentByNim)
router.get("/faculty/:faculty", student.getStudentByFaculty)
router.get("/major/:major", student.getStudentByMajor)
router.put("/update/:id", student.updateStudent)
router.delete("/delete/:id", student.deleteStudent)
router.delete("/delete/many", student.deleteMultipleStudents)
router.delete("/delete/faculty", student.deleteByFaculty)
router.delete("/delete/major", student.deleteByMajor)
router.delete("delete/:nim", student.deleteByNim)

export default router