const express = require('express')
const app = express()
const errorMiddleware = require('./middleware/errorMiddleware')
const cors = require('cors')
const authRoutes = require('./routes/authRoutes')

app.use(express.json())

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    }),
)

app.use('/api/auth', authRoutes)

app.use(errorMiddleware)

module.exports = app
