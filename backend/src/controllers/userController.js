const userService = require('../services/userService')
const { apiError } = require('../utils/response')
const { createOrUpdateSchema } = require('../validators/userValidation')

exports.create = async (req, res, next) => {
    try {
        const { error, value } = createOrUpdateSchema.validate(req.body)

        if (error) {
            throw apiError(400, error)
        }

        const user = await userService.create(value)

        return res.status(201).json({
            success: true,
            message: 'User Created Successfully',
            data: user,
        })
    } catch (error) {
        next(error)
    }
}

exports.getAll = async (req, res, next) => {
    try {
        const { page, limit } = req.query
        const { count, rows: users } = await userService.getAll(page, limit)

        return res.status(200).json({
            success: true,
            message: 'All users fetched successfully',
            data: users,
            pagination: {
                totalRecords: count,
                totalPages: Math.ceil(count / limit),
                currentPage: page,
                pageSize: limit,
            },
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
        const { error, value } = createOrUpdateSchema.validate(req.body)

        if (error) {
            throw apiError(400, error)
        }

        const updated = await userService.update(req.params.id, value)

        return res.status(200).json({
            success: true,
            message: 'User updated successfully',
        })
    } catch (error) {
        next(error)
    }
}

exports.delete = async (req, res, next) => {
    try {
        const { id } = req.params

        const deleted = await userService.delete(id, req.user.id)

        return res.status(200).json({
            success: true,
            message: 'User deleted successfully',
            data: deleted,
        })
    } catch (error) {
        next(error)
    }
}
