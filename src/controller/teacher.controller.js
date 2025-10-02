import { prisma } from "../lib/prisma.js";

export const addTeacher = async (req, res) => {
  const { data } = req.body;
  try {
    const response = await prisma.teacher.create({ data });
    res.json({
      code: 200,
      msg: "successfully added teacher",
      data: response,
      length: 1,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error adding teacher", error });
  }
};

export const addManyTeachers = async (req, res) => {
  const { data } = req.body;
  try {
    const response = await prisma.teacher.createMany({ data });
    res.json({
      code: 200,
      msg: "successfully added multiple teachers",
      data: response,
      length: response.length,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error adding teachers", error });
  }
};

export const getAllTeachers = async (req, res) => {
  try {
    const response = await prisma.teacher.findMany();
    res.json({
      code: 200,
      msg: "successfully fetched all teachers data",
      length: response.length,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching teachers data", error });
  }
};

export const getTeacher = async (req, res) => {
  const { length } = req.params;
  try {
    const response = await prisma.teacher.findMany({
      take: length,
      orderBy: { createdAt: "desc" },
    });
    res.json({
      code: 200,
      msg: "successfully fetched teachers data",
      length: response.length,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching teachers data", error });
  }
};

export const getTeacherById = async (req, res) => {
  const { id } = req.params;
  try {
    const response = await prisma.teacher.findUnique({ where: { id } });
    res.json({
      code: 200,
      msg: "successfully fetched teacher data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching teacher data", error });
  }
};

export const getTeacherByNip = async (req, res) => {
  const { nip } = req.query;
  console.log(nip)
  try {
    const response = await prisma.teacher.findUnique({ where: { nip: { equals: nip, mode: "insensitive" } } });
    res.json({
      code: 200,
      msg: "successfully fetched teacher data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching teacher data", error });
  }
};

export const updateTeacher = async (req, res) => {
  const { id } = req.params;
  const { data } = req.body;
  try {
    const response = await prisma.teacher.update({
      where: { id },
      data
    });
    res.json({
      code: 200,
      msg: "successfully updated teacher data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error updating teacher data", error });
  }
};

export const deleteTeacher = async (req, res) => {
  const { id } = req.params;
  try {
    const response = await prisma.teacher.delete({ where: { id } });
    res.json({
      code: 200,
      msg: "successfully deleted teacher data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error deleting teacher data", error });
  }
};

export const deleteMultipleTeachers = async (req, res) => {
  const { id } = req.body;
  try {
    const response = await prisma.teacher.deleteMany({
      where: { id: { in: id } },
    });
    res.json({
      code: 200,
      msg: "successfully deleted multiple teachers data",
      count: response.count,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error deleting teachers data", error });
  }
};

export const deleteByNip = async (req, res) => {
  const { nip } = req.params;
  try {
    const response = await prisma.teacher.delete({ where: { nip } });
    res.json({
      code: 200,
      msg: "successfully fetched teacher data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching teacher data", error });
  }
};