
import AppDataSource from "./config/data-source.js";
import app from "./app.js";

const PORT = 3000;

async function startServer() {
    try {
        await AppDataSource.initialize();

        console.log("PostgreSQL Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
    }
}

startServer();
