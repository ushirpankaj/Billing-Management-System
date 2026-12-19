const express = require('express')
const app = express()
const authRoutes = require('./routes/authRoutes')
const errorMiddleware = require('./middleware/errorMiddleware')

app.use(express.json())

app.use('/api/auth', authRoutes)

app.use(errorMiddleware)

module.exports = app
