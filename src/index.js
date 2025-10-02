import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

import studentRoutes from "./routes/student.routes.js"
import teacherRoutes from "./routes/teacher.routes.js"
import subjectRoutes from "./routes/subject.routes.js"

app.use("/api/subject/", subjectRoutes)
app.use("/api/student/", studentRoutes)
app.use("/api/teacher/", teacherRoutes)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


