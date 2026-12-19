const db = require('../models')
const { apiError } = require('../utils/response')
const bcrypt = require('bcrypt')

exports.register = async (body) => {
    const { name, email, password } = body

    const existingUser = await db.User.findOne({ where: { email } })

    if (existingUser) {
        throw apiError(409, 'Email is already registered')
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await db.User.create({
        name,
        email,
        password_hash: hashedPassword,
    })

    const userResponse = user.toJSON()

    delete userResponse.password_hash

    return userResponse
}
