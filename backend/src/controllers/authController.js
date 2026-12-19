const { apiError } = require('../utils/response')
const { registerSchema } = require('../validators/authValidation')
const authService = require('../services/authService')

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
