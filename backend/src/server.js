import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import authRoutes from "./routes/authRoutes.js";  
import connectDb from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

// Initialize Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to the database
connectDb();
// Routes
app.use("/api/notes", notesRoutes);
app.use("/api/auth", authRoutes);  // Auth routes
//
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

/* app.get("/api/notes",(req,res) => { res.send("Youve got 10 notes"); }); app.post("/api/notes", (req, res) => { res.status(201).send("Notes created successfully"); }); app.put("/api/notes/:id", (req, res) => { res.status(200).send("Notes updated successfully"); }); app.delete("/api/notes/:id", (req, res) => { res.status(204).send("Notes deleted successfully"); }); app.listen(5000, () => { console.log("Server is running on port 5000"); }); */ //mongodb+srv://richardkodah2003:jMwPAWjTmcz2ajGw@cluster0.n6jlo5k.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0