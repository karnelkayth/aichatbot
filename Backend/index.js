const express = require('express')
const app = express()
const cors = require('cors')

// app
app.use(cors())
app.use(express.json())

// require route file
const HandleChat = require('./Route/HandleChat')

// use route
app.post('/chat', HandleChat)

// server listen
app.listen(8000, () => {
    console.log('server is started')
})