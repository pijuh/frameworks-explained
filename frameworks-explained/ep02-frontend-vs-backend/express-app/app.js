// ENTRY POINT: create the app, plug in middleware and routes, start listening.
const express = require("express");
const todoRoutes = require("./routes/todos");

const app = express();
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "Hello, Seekers" }));
app.use("/todos", todoRoutes);

app.listen(3001, () => console.log("Express listening on http://localhost:3001"));
