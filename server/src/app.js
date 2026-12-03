import express from "express";
import cors from "cors";
import helmet from "helmet";

import taskRoutes from "./routes/taskRoutes.js";

const app = express();

const allowedOrigins = (
    process.env.CLIENT_URL || "http://localhost:8080,http://localhost:5173"
).split(",").map(origin => origin.trim());

app.use(helmet());

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        callback(new Error("Origin not allowed by CORS"));
    }
}));

app.use(express.json({ limit: "10kb" }));

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        service: "taskflow-api"
    });
});

// Task APIs
app.use("/api/tasks", taskRoutes);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Centralized error handling
app.use((error, req, res, next) => {
    console.error(error);

    res.status(500).json({
        message: "Internal server error"
    });
});

export default app;