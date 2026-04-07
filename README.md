# ⚔️ Quest Log v1.0

A gamified, 8-bit daily task tracker built to turn productivity into an RPG experience. This project was developed as a 48-hour full-stack sprint to demonstrate CRUD functionality, user state persistence, and retro UI design.

## 🚀 Live Demo
*Coming Soon (Deployment in Progress)*

## 🛠️ Tech Stack

**Frontend:**
* **React + Vite:** Fast, modern UI development.
* **Axios:** For seamless API communication.
* **NES.css:** 8-bit CSS framework for that retro aesthetic.
* **Google Fonts:** "Press Start 2P" for authentic gaming typography.

**Backend:**
* **Node.js & Express:** Robust server-side logic.
* **MongoDB Atlas:** Cloud-hosted NoSQL database.
* **Mongoose:** Data modeling for Tasks and User Stats.
* **Dotenv:** Secure environment variable management.

## ✨ Key Features

* **Quest Management:** Add, complete, and track daily tasks.
* **RPG Mechanics:** Earn **100 XP** per day upon completion of all quests.
* **Leveling System:** Automatic level-ups every 500 XP.
* **Streak Tracking:** Logic-based streaks that reward consistent daily usage.
* **Auto-Reset:** Quests are filtered by date, providing a fresh "Quest Log" every morning.
* **8-Bit UI:** Fully responsive retro design with custom scanline effects.

## 📂 Project Structure

```text
quest-log/
├── client/          # React frontend (Vite)
├── server/          # Node.js Express backend
│   ├── models/      # Mongoose Schemas (Task, User)
│   └── index.js     # Server entry point & API routes
└── README.md
