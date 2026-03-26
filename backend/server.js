const express = require("express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")

const app = express()

app.use(cors())
app.use(express.json())

// Correct frontend path
const frontendPath = path.join(__dirname, "..", "frontend")

// JSON file
const DATA_FILE = path.join(__dirname, "users.json")

// Read users
function getUsers() {
  if (!fs.existsSync(DATA_FILE)) return []
  return JSON.parse(fs.readFileSync(DATA_FILE))
}

// Save users
function saveUsers(users) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2))
}

// LOGIN API
app.post("/api/login", (req, res) => {
  const { name, height, weight } = req.body

  if (!name || !height || !weight) {
    return res.status(400).json({ message: "All fields required" })
  }

  const users = getUsers()

  const newUser = {
    _id: Date.now().toString(),
    name,
    height,
    weight
  }

  users.push(newUser)
  saveUsers(users)

  res.json(newUser)
})

// GET USER API
app.get("/api/user/:id", (req, res) => {
  const users = getUsers()
  const user = users.find(u => u._id === req.params.id)

  if (!user) {
    return res.status(404).json({ message: "User not found" })
  }

  res.json(user)
})

// Serve frontend files
app.use(express.static(frontendPath))

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"))
})

// Start server
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000")
})