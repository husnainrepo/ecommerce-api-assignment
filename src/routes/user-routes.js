
import express from "express";
import AppDataSource from "../config/data-source.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        // Get data sent by the user
        const { name, email, password } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Connect to the User table
        const userRepository = AppDataSource.getRepository("User");

        // Prepare new user data
        const newUser = userRepository.create({
            name: name,
            email: email,
            password: password
        });

        // Save user in PostgreSQL
        const savedUser = await userRepository.save(newUser);

        // Send successful response
        res.status(201).json({
            message: "User created successfully",
            user: {
                id: savedUser.id,
                name: savedUser.name,
                email: savedUser.email
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error creating user"
        });
    }
});

export default router;
