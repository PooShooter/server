import { prisma } from "../lib/prisma.js";

export const addSubject = async (req, res) => {
  const { data } = req.body;
  console.log({data})
  try {
    const response = await prisma.subject.create({ data });
    res.json({
      code: 200,
      msg: "successfully added subject",
      data: response,
      length: 1,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error adding subject", error });
  }
}; 

export const addManySubjects = async (req, res) => {
  const { data } = req.body;
  try {
    const response = await prisma.subject.createMany({ data });
    res.json({
      code: 200,
      msg: "successfully added multiple subjects",
      data: response,
      length: response.length,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error adding subjects", error });
  }
};

export const getAllSubjects = async (req, res) => {
  try {
    const response = await prisma.subject.findMany();
    res.json({
      code: 200,
      msg: "successfully fetched all subjects data",
      length: response.length,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching subjects data", error });
  }
};

export const getSubjectById = async (req, res) => {
  const { id } = req.params;
  try {
    const response = await prisma.subject.findUnique({ where: { id } });
    res.json({
      code: 200,
      msg: "successfully fetched subject data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error fetching subject data", error });
  }
};

export const updateSubject = async (req, res) => {
  const { id } = req.params;
  const { data } = req.body;
  try {
    const response = await prisma.subejct.update({
      where: { id },
      data: { data },
    });
    res.json({
      code: 200,
      msg: "successfully updated subject data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error updating subject data", error });
  }
};

export const deleteSubject = async (req, res) => {
  const { id } = req.params;
  try {
    const response = await prisma.subject.delete({ where: { id } });
    res.json({
      code: 200,
      msg: "successfully deleted subject data",
      length: 1,
      data: response,
    });
  } catch (error) {
    res.json({ code: 400, msg: "error deleting subject data", error });
  }
};