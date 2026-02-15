const express = require("express")
const cors = require("cors")
require("./connection")           // your MongoDB connection
const stuModel = require("./model/student")

const app = express()
app.use(express.json())
app.use(cors())

// Root
app.get("/", (req, res) => res.send("Hello World"))

// Add student
app.post("/add", async (req, res) => {
  try {
    await stuModel(req.body).save()
    res.status(201).send("Student added")
  } catch (err) {
    res.status(400).send(err.message)
  }
})

// View students
app.get("/view", async (req, res) => {
  try {
    const data = await stuModel.find()
    res.status(200).send(data)
  } catch (err) {
    res.status(500).send(err.message)
  }
})

// Delete student
app.delete("/remove/:id", async (req, res) => {
  await stuModel.findByIdAndDelete(req.params.id)
  res.send("Student deleted")
})

// Update student
app.put("/edit/:id", async (req, res) => {
  await stuModel.findByIdAndUpdate(req.params.id, req.body)
  res.send("Student updated")
})

// Port
app.listen(3010, () => console.log("Server running on http://localhost:3010"))
