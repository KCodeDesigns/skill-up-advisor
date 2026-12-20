import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import aiRoutes from "./routes/ai.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
console.log("Server is starting...");
app.use("/api/ai", aiRoutes);

app.get("/api/health", (req, res) =>{

res.json({
    status: "success",
    message: "Server is running"
})
});

app.get("/api/profile", (req, res) =>{

res.json({
    status: "success",
    message: "Profile added successfully"
})
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
