require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI) {
    console.error("Missing MONGO_URI. Copy .env.example to .env and fill it in.");
    process.exit(1);
}

const app = express();
app.use(express.json());

// Create
app.post("/users", async (req, res) => {
    const user = await User.create(req.body);
    res.status(201).send({ message: "User Created", data: user });
});

// Read all
app.get("/users", async (req, res) => {
    const users = await User.find();
    res.send({ message: "All Users", data: users });
});

// Read one
app.get("/users/:id", async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).send({ message: "User Not Found" });
    res.send({ message: "Single User", data: user });
});

// Update
app.put("/users/:id", async (req, res) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    if (!user) return res.status(404).send({ message: "User Not Found" });
    res.send({ message: "User Updated", data: user });
});

// Delete
app.delete("/users/:id", async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).send({ message: "User Not Found" });
    res.send({ message: "User Deleted" });
});

// Express 5 passes rejected promises here, so routes need no try/catch
app.use((err, req, res, next) => {
    if (err.name === "CastError") return res.status(400).send({ error: "Invalid ID" });
    if (err.name === "ValidationError") return res.status(400).send({ error: err.message });
    if (err.code === 11000) return res.status(409).send({ error: "Email already exists" });
    if (err.type === "entity.parse.failed") return res.status(400).send({ error: "Invalid JSON" });
    console.error(err);
    res.status(500).send({ error: "Internal server error" });
});

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
    })
    .catch((err) => {
        console.error("MongoDB connection failed:", err.message);
        process.exit(1);
    });
