import { Router } from "express";
import Student from "../models/Student.js";

const router = Router();

// GET all students
router.get("/", async (_req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET one student
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create
router.post("/", async (req, res) => {
  try {
    const { name, age, class: cls } = req.body;
    const student = await Student.create({ name, age, class: cls });
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update
router.put("/:id", async (req, res) => {
  try {
    const { name, age, class: cls } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, age, class: cls },
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Deleted", id: student._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

