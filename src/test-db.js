
import AppDataSource from "./config/data-source.js";

async function testConnection() {
    try {
        await AppDataSource.initialize();

        console.log("PostgreSQL Connected Successfully!");
        console.log("Database:", AppDataSource.options.database);

    } catch (error) {
        console.log("Database Connection Failed!");
        console.log(error.message);

        process.exitCode = 1;

    } finally {
        if (AppDataSource.isInitialized) {
            await AppDataSource.destroy();
        }
    }
}

testConnection();
