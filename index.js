require('dotenv').config()
const express = require('express');
const app = express()
const cors = require('cors')
const route  = require('./route');
const mongodbConfig = require('./dbConfig/mongodbConfig');
const port = 5000
const path = require("path")



mongodbConfig()

app.use(express.json())
app.use(cors())
app.use(route)
app.use('/uploads',express.static(path.join(__dirname,"uploads")))
// app.use('/uploads', express.static('uploads'))


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})