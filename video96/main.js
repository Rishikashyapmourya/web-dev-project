import mongoose from "mongoose";
import express from "express";
import { todo } from "./modules/todo.js";

let conn = await mongoose.connect("mongodb://localhost:27017/todo")

const app = express()
const port = 3000

app.get('/', (req, res) => {

  const todo = new todo({
    title: "this is a new todo",
    desc: "this is for data save",
    isDone: false
  })

  todo.save()

  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})