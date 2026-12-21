const userService = require('../services/userService')
const { apiError } = require('../utils/response')
const { updateSchema } = require('../validators/userValidation')

exports.getAll = async (req, res, next) => {
    try {
        const users = await userService.getAll()

        return res.status(200).json({
            success: true,
            message: 'All users fetched successfully',
            data: users,
        })
    } catch (error) {
        next(error)
    }
}

exports.getById = async (req, res, next) => {
    try {
        const user = await userService.getById(req.params.id)

        return res.status(200).json({
            success: true,
            message: 'User fetched successfully',
            data: user,
        })
    } catch (error) {
        next(error)
    }
}

exports.update = async (req, res, next) => {
    try {
        const { error, value } = updateSchema.validate(req.body)

        if (error) {
            throw apiError(400, error)
        }

        const updated = await userService.update(req.params.id, value)

        return res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: updated,
        })
    } catch (error) {
        next(error)
    }
}

exports.delete = async (req, res, next) => {
    try {
        const { id } = req.params

        const deleted = await userService.delete(id)

        return res.status(200).json({
            success: true,
            message: 'User deleted successfully',
        })
    } catch (error) {
        next(error)
    }
}
