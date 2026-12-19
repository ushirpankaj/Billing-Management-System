const db = require('../models')
const { apiError } = require('../utils/response')
const bcrypt = require('bcrypt')
const {
    generateAccessToken,
    generateRefreshToken,
    hashToken,
} = require('../utils/token')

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

exports.login = async (userData, userAgent, ipAddress) => {
    const { email, password } = userData

    const user = await db.User.unscoped().findOne({
        where: { email },
    })

    if (!user || !user.is_active) {
        throw apiError(401, 'Invalid credentials')
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash)

    if (!passwordMatch) {
        throw apiError(401, 'Invalid credential')
    }

    const session = await db.Session.create({
        user_id: user.id,
        refresh_token_hash: 'pending',
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        user_agent: userAgent,
        ip_address: ipAddress,
    })

    const accessToken = generateAccessToken(user.id, session.id)

    const refreshToken = generateRefreshToken(user.id, session.id)

    session.refresh_token_hash = hashToken(refreshToken)
    await session.save()

    return { accessToken, refreshToken, user: user.toJSON() }
}
