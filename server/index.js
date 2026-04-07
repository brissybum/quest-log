const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');
require('dotenv').config();

// 1. Initialize the App
const app = express();

// 2. Middleware (The Rules)
app.use(cors()); // Allows your React frontend to talk to this server
app.use(express.json()); // Allows the server to read JSON data sent in requests

// 3. Import the Model
const Task = require('./models/Task');

// --- 4. ROUTES (The Actions) ---

// GET: Fetch all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    // This creates a YYYY-MM-DD string based on your local time
    const today = new Date().toLocaleDateString('en-CA'); 
    const tasks = await Task.find({ date: today });
    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
});

// POST: Add a new task
app.post('/api/tasks', async (req, res) => {
  try {
    const today = new Date().toLocaleDateString('en-CA');
    const newTask = new Task({
      text: req.body.text,
      date: today, // Ensures the date matches the GET query
      isCompleted: false
    });
    const savedTask = await newTask.save();
    res.json(savedTask);
  } catch (err) {
    res.status(500).json(err);
  }
});

// PATCH: Toggle task completion
app.patch('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).send("Task not found");
    
    task.isCompleted = !task.isCompleted;
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Error updating task", error: err });
  }
});

// DELETE: Remove a task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting task", error: err });
  }
});

app.post('/api/user/complete-day', async (req, res) => {
  try {
    // Find the user or create a new one if it's the first time
    let user = await User.findOne({ username: "Hero" });
    if (!user) {
      user = new User({ username: "Hero", streak: 0, xp: 0, level: 1 });
    }

    const today = new Date().toLocaleDateString('en-CA');

    if (user.lastCompletedDate === today) {
      return res.status(400).json({ message: "You already claimed your reward today!" });
    }

    // Streak Logic
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toLocaleDateString('en-CA');

    if (user.lastCompletedDate === yesterdayStr) {
      user.streak += 1;
    } else {
      user.streak = 1;
    }

    user.lastCompletedDate = today;
    user.xp += 100;

    // Simple Level Up
    if (user.xp >= 500) {
      user.level += 1;
      user.xp = 0;
    }

    await user.save();
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error: Could not save stats" });
  }
});

// GET user stats
app.get('/api/user/stats', async (req, res) => {
  let user = await User.findOne({ username: "Hero" });
  if (!user) user = await User.create({ username: "Hero" });
  res.json(user);
});

// --- 5. DATABASE & SERVER START ---

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Database Connected Successfully"))
  .catch(err => console.error("❌ DB Connection Error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is sprinting on port ${PORT}`);
});