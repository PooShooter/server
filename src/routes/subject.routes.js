import { Router } from "express";
import * as subject from "../controller/subject.controller.js";

const router = Router()

router.post("/", subject.addSubject)
router.post("/many", subject.addManySubjects)
router.get("/", subject.getAllSubjects)
router.get("/id/:id", subject.getSubjectById)
router.put("/update/:id", subject.updateSubject)
router.delete("/delete/:id", subject.deleteSubject)

export default router