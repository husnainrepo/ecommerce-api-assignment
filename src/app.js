
import express from "express";
import userRoutes from "./routes/user-routes.js";

const app = express();

// IMPORTANT: This must come before userRoutes
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("E-commerce Backend is Running!");
});

// User API
app.use("/users", userRoutes);

export default app;
