const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Todo = require("./models/Todo");

const app = express();


app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

mongoose.connect("mongodb+srv://admin:admin123@cluster0.ne0ohfm.mongodb.net/todo_app")
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch(err => console.log(err));


app.get("/api/todos", async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
});


app.post("/api/todos", async (req, res) => {
  const todo = new Todo(req.body);
  await todo.save();
  res.json("Added");
});


app.put("/api/todos/:id", async (req, res) => {
  await Todo.findByIdAndUpdate(req.params.id, req.body);
  res.json("Updated");
});


app.patch("/api/todos/:id/done", async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  todo.done = !todo.done;
  await todo.save();
  res.json("Done updated");
});


app.delete("/api/todos/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});


app.listen(5000, () => console.log("Server running on port 5000"));