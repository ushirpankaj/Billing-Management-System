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
const invoiceRoutes = require('./routes/invoiceRoutes')
const authenticate = require('./middleware/authMiddleware')

app.use(express.json())
app.use(cookieParser())

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    }),
)

app.use('/api/auth', authRoutes)
app.use(authenticate)
app.use('/api/users', userRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/products', productRoutes)
app.use('/api/invoices', invoiceRoutes)

app.use(errorMiddleware)

module.exports = app
