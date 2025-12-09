const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();
app.use(express.json());

// ---- MongoDB Connection ----
mongoose.connect("mongodb+srv://anup:Anup%40123@cluster0.iq7y4xo.mongodb.net/crud?retryWrites=true&w=majority", {
    // useNewUrlParser: true,
    // useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected ✔️"))
.catch(err => console.log("Mongo Error:", err));

// -----------------------------
// CREATE (POST)
app.post("/users", async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).send({ message: "User Created", data: user });
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
});

// READ ALL (GET)
app.get("/users", async (req, res) => {
    const users = await User.find();
    res.send({ message: "All Users", data: users });
});

// READ SINGLE (GET)
app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) return res.status(404).send({ message: "User Not Found" });

        res.send({ message: "Single User", data: user });
    } catch (err) {
        res.status(400).send({ error: "Invalid ID" });
    }
});

// UPDATE (PUT)
app.put("/users/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!user) return res.status(404).send({ message: "User Not Found" });

        res.send({ message: "User Updated", data: user });
    } catch (err) {
        res.status(400).send({ error: "Invalid ID" });
    }
});

// DELETE (DELETE)
app.delete("/users/:id", async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.send({ message: "User Deleted" });
    } catch (err) {
        res.status(400).send({ error: "Invalid ID" });
    }
});

app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});

