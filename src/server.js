import express from 'express'
import { config } from "dotenv"
import { connectDB, disconnectDB } from './config/db.js'

//import routes
import movieRoute from "./routes/movieRoutes.js"
import authRoutes from "./routes/authRoutes.js"

config();
connectDB();

const app = express();

//API Routes
app.use("/movies", movieRoute)
app.use("/auth", authRoutes)

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`)
})

//Handle unhandled promise rejections (e.g., database connection errors)
process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection", err);
    server.close(async () => {
        await disconnectDB();
        process.exit(1)
    })
})

// Handle uncaught exceptions
process.on("uncaughtException", async (err) => {
    console.error("Uncaught Exception", err);
    server.close(async () => {
        await disconnectDB();
        process.exit(1)
    })
})

// Graceful shutdown
process.on("SIGTERM", async (err) => {
    console.log("SIGTERM recieved, shutting down gracefully", err);
    server.close(async () => {
        await disconnectDB();
        process.exit(0);
    })
})