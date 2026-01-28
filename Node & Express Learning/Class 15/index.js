const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

app.get("/api/users", (req, res) => {
    const users = JSON.parse(fs.readFileSync("data.json"));
    res.json(users);
});
app.get("/api/users/:id", (req, res) => {
    const users = JSON.parse(fs.readFileSync("data.json"));
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
});
app.post("/api/users", (req, res) => {
    const users = JSON.parse(fs.readFileSync("data.json"));
    const newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1, 
        name: req.body.name
    };
    users.push(newUser);
    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
    res.json(newUser);
});
app.put("/api/users/:id", (req, res) => {
    const users = JSON.parse(fs.readFileSync("data.json"));
    const id = Number(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    users[userIndex].name = req.body.name || users[userIndex].name;

    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
    res.json(users[userIndex]);
});
app.delete("/api/users/:id", (req, res) => {
    const users = JSON.parse(fs.readFileSync("data.json"));
    const id = Number(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    const deletedUser = users.splice(userIndex, 1)[0];
    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
    res.json(deletedUser);
});
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
