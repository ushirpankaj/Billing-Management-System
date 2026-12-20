const userService = require('../services/userService')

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
    } catch (error) {
        next(error)
    }
}

exports.delete = async (req, res, next) => {
    try {
    } catch (error) {
        next(error)
    }
}
