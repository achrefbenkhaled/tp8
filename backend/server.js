const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// App setup
const app = express();
const port = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Connect to MongoDB via Docker
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté via Docker"))
  .catch(err => console.error("Erreur de connexion à MongoDB:", err));

// Schema + Model (task)
const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false }
});

const Task = mongoose.model("Task", taskSchema);

// Routes
app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération des tâches" });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Serveur Express sur http://localhost:${port}`);
});
