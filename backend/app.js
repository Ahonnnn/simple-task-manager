
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Data sementara untuk percobaan
const tasks = [
    {
        id: 1,
        title: "Belajar Render",
        completed: false
    },
    {
        id: 2,
        title: "Membuat REST API",
        completed: true
    }
];

// Endpoint utama
app.get("/", (req, res) => {
    res.json({
        app: "Simple Task Manager API",
        developer: "Phiong Herson",
        role: "Back-End Developer",
        version: "1.0.0",
        status: "Running",
        message: "Auto-Deploy Berhasil"
    });
});

// Endpoint informasi aplikasi
app.get("/api/about", (req, res) => {
    res.json({
        name: "Simple Task Manager",
        description: "Aplikasi manajemen tugas sederhana",
        framework: "Express.js",
        platform: "Render",
        deployment: "Automatic Deployment"
    });
});

// Endpoint daftar tugas
app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

// Endpoint health check untuk QA
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy"
    });
});

// Menjalankan server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
