import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// basic config 
// to allow json support from backend
app.use(express.json({ limit: "16kb" })); // limiting the size of json file
app.use(express.urlencoded({ extended: true, limit: "16kb" })); //to accept url encoding with limit size
app.use(express.static("public")) // making public folder accesss with its content
app.use(cookieParser());
// cors config
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"]
}));

// imports the routes

import healthCheckRouter from './routes/healthCheck.routes.js';
import authRouter from './routes/auth.routes.js';
import projectRouter from './routes/project.routes.js';

app.use('/api/v1/healthcheck', healthCheckRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/projects', projectRouter);

export default app;