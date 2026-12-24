const { apiError } = require('../utils/response')
const { registerSchema } = require('../validators/authValidation')
const authService = require('../services/authService')
const { setRefreshCookie, clearRefreshCookie } = require('../utils/cookie')

exports.register = async (req, res, next) => {
    try {
        const { error, value } = registerSchema.validate(req.body, {
            abortEarly: false,
        })

        if (error) {
            throw apiError(
                400,
                error.details.map((err) => err.message),
            )
        }

        const user = await authService.register(value)

        return res.status(201).json({
            success: true,
            message: 'User Registered Successfully',
            data: user,
        })
    } catch (error) {
        next(error)
    }
}

exports.login = async (req, res, next) => {
    try {
        const userAgent = req.get('user-agent')
        const ipAddress = req.ip
        const userData = await authService.login(req.body, userAgent, ipAddress)

        setRefreshCookie(res, userData.refreshToken)

        return res.status(200).json({
            message: 'Login successful',
            accessToken: userData.accessToken,
            user: {
                id: userData.user.id,
                name: userData.user.name,
                email: userData.user.email,
            },
        })
    } catch (error) {
        next(error)
    }
}

exports.refresh = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken

        if (!refreshToken) {
            throw apiError(401, 'Refresh token missing')
        }

        const { newRefreshToken, newAccessToken, user } =
            await authService.refresh(refreshToken)

        setRefreshCookie(res, newRefreshToken)

        return res.status(200).json({
            accessToken: newAccessToken,
            user,
        })
    } catch (error) {
        next(error)
    }
}

exports.logout = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken

        if (!refreshToken) {
            throw apiError(401, 'refresh token missing')
        }

        await authService.logout(refreshToken)
        clearRefreshCookie(res)

        return res.status(200).json({
            success: true,
            message: 'Logout Successfully',
        })
    } catch (error) {
        next(error)
    }
}
