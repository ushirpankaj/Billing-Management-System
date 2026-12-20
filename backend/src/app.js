const express = require('express')
const app = express()
const errorMiddleware = require('./middleware/errorMiddleware')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')
const customerRoutes = require('./routes/customerRoutes')
const categoryRoutes = require('./routes/categoryRoutes')
const productRoutes = require('./routes/productRoutes')

app.use(express.json())
app.use(cookieParser())

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    }),
)

app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)
app.use('/api/user', customerRoutes)
app.use('/api/user', categoryRoutes)
app.use('/api/user', productRoutes)

app.use(errorMiddleware)

module.exports = app
