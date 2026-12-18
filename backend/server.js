require('dotenv').config()

const app = require('./src/app')
const sequelize = require('./config/sequelize')

const PORT = process.env.PORT || 8000

const startServer = async () => {
    try {
        try {
            await sequelize.authenticate()
            console.log(
                'Database connection has been established successfully.',
            )
        } catch (error) {
            console.error('Unable to connect to the database:', error)
        }

        const server = app.listen(PORT, () => {
            console.log(`Server Running on port ${PORT}`)
        })

        const shutdown = async (signal) => {
            console.log(`${signal} received. Shutting down...`)

            server.close(async () => {
                try {
                    await sequelize.close()
                    console.log('PostgreSQL connection closed')

                    process.exit(0)
                } catch (error) {
                    console.error('Shutdown error:', error)
                    process.exit(1)
                }
            })
        }

        process.on('SIGINT', () => shutdown('SIGINT'))
        process.on('SIGTERM', () => shutdown('SIGTERM'))
    } catch (error) {
        console.error('Server startup failed:', error.message)
        process.exit(1)
    }
}

startServer()
