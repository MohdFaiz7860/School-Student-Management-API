import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

//POST - Add New Student 
router.post("/", async (req, res) => {
    try {
        const { id, name, cgpa } = req.body;
        const student = new Student({ id, name, cgpa });
        await student.save();
        res.status(201).json(student);
    } catch(err){
       res.status(400).json({ message: error.message }); 
    }
});

//GET - View All Students

router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


//GET - View One Students By :ID
router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findOne({ id: req.params.id });
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//PUT - Update Student 

router.put("/:id", async (req, res) => {
    try {
        const updated = await Student.findOneAndUpdate(
            { id: req.params.id },
            req.body,
            { new: true }
        );
        if (!updated) return res.status(404).json({ message: "Student not found" });
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


//Delete Student 
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Student.findOneAndDelete({ id: req.params.id });
        if (!deleted) return res.status(404).json({ message: "Student not found" });
        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;