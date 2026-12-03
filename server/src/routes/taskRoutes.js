import express from "express";
import mongoose from "mongoose";
import Task from "../models/task.js";

const router = express.Router();

// GET all tasks
router.get("/", async (req, res, next) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });

        res.json(tasks);

    } catch (error) {
        next(error);
    }
});

// CREATE a task
router.post("/", async (req, res, next) => {
    try {
        const { title } = req.body;

        if (
            typeof title !== "string" ||
            !title.trim() ||
            title.trim().length > 120
        ) {
            return res.status(400).json({
                message: "A valid task title is required"
            });
        }

        const task = await Task.create({
            title: title.trim()
        });

        res.status(201).json(task);

    } catch (error) {
        next(error);
    }
});

// UPDATE a task
router.patch("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const updates = {};

        if ("title" in req.body) {
            if (
                typeof req.body.title !== "string" ||
                !req.body.title.trim() ||
                req.body.title.trim().length > 120
            ) {
                return res.status(400).json({
                    message: "Invalid task title"
                });
            }

            updates.title = req.body.title.trim();
        }

        if ("completed" in req.body) {
            if (typeof req.body.completed !== "boolean") {
                return res.status(400).json({
                    message: "Completed must be a boolean"
                });
            }

            updates.completed = req.body.completed;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid updates provided"
            });
        }

        const task = await Task.findByIdAndUpdate(
            id,
            updates,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json(task);

    } catch (error) {
        next(error);
    }
});

// DELETE a task
router.delete("/:id", async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
});

export default router;