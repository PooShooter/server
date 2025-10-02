import { prisma } from "../lib/prisma.js";

export const addStudent = async (req, res) => {
  const { data } = req.body;
  try {
    const response = await prisma.student.create({ data });
    res.json({
      code: 200,
      msg: "successfully added student",
      data: response,
      length: 1,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error adding student", error });
  }
};

export const addManyStudents = async (req, res) => {
  const { data } = req.body;
  try {
    const response = await prisma.student.createMany({ data });
    res.json({
      code: 200,
      msg: "successfully added multiple students",
      data: response,
      length: response.length,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error adding students", error });
  }
};

export const getAllStudents = async (req, res) => {
  try {
    const response = await prisma.student.findMany();
    res.json({
      code: 200,
      msg: "successfully fetched all students data",
      length: response.length,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching students data", error });
  }
};

export const getStudent = async (req, res) => {
  const { length } = req.params;
  try {
    const response = await prisma.student.findMany({
      take: length,
      orderBy: { createdAt: "desc" },
    });
    res.json({
      code: 200,
      msg: "successfully fetched students data",
      length: response.length,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching students data", error });
  }
};

export const getStudentById = async (req, res) => {
  const { id } = req.params;
  try {
    const response = await prisma.student.findUnique({ where: { id } });
    res.json({
      code: 200,
      msg: "successfully fetched student data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching student data", error });
  }
};

export const getStudentByNim = async (req, res) => {
  const { nim } = req.query;
  console.log(nim)
  try {
    const response = await prisma.student.findUnique({ where: { nim: { equals: nim, mode: "insensitive" } } });
    res.json({
      code: 200,
      msg: "successfully fetched student data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching student data", error });
  }
};

export const getStudentByFaculty = async (req, res) => {
  const { faculty } = req.params;
  try {
    const response = await prisma.student.findMany({
      where: { nim: { startsWith: faculty, mode: "insensitive" } },
    });
    res.json({
      code: 200,
      msg: "successfully fetched students data",
      length: response.length,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching students data", error });
  }
};

export const getStudentByMajor = async (req, res) => {
  const { major } = req.params;
  try {
    const response = await prisma.student.findMany({
      where: { nim: { startsWith: major, mode: "insensitive" } },
    });
    res.json({
      code: 200,
      msg: "successfully fetched students data",
      length: response.length,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching students data", error });
  }
};

export const updateStudent = async (req, res) => {
  const { id } = req.params;
  const { username, password, nim, email } = req.body;
  try {
    const response = await prisma.student.update({
      where: { id },
      data: { username, password, nim, email },
    });
    res.json({
      code: 200,
      msg: "successfully updated student data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error updating student data", error });
  }
};

export const deleteStudent = async (req, res) => {
  const { id } = req.params;
  try {
    const response = await prisma.student.delete({ where: { id } });
    res.json({
      code: 200,
      msg: "successfully deleted student data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error deleting student data", error });
  }
};

export const deleteMultipleStudents = async (req, res) => {
  const { id } = req.body;
  try {
    const response = await prisma.student.deleteMany({
      where: { id: { in: id } },
    });
    res.json({
      code: 200,
      msg: "successfully deleted multiple students data",
      count: response.count,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error deleting students data", error });
  }
};

export const deleteByFaculty = async (req, res) => {
  const { faculty } = req.body;
  try {
    const response = await prisma.student.deleteMany({
      where: { nim: { startsWith: faculty, mode: "insensitive" } },
    });
    res.json({
      code: 200,
      msg: "successfully deleted students data",
      length: response.length,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error deleting students data", error });
  } 
}

export const deleteByMajor = async (req, res) => {
  const { major } = req.body;
  try {
    const response = await prisma.student.deleteMany({
      where: { nim: { startsWith: major, mode: "insensitive" } },
    });
    res.json({
      code: 200,
      msg: "successfully fetched students data",
      length: response.length,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching students data", error });
  }
};

export const deleteByNim = async (req, res) => {
  const { nim } = req.params;
  try {
    const response = await prisma.student.delete({ where: { nim } });
    res.json({
      code: 200,
      msg: "successfully fetched student data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching student data", error });
  }
};