const db = require('../models')
const customerService = require('../services/customerService')
const { createOrUpdateSchema } = require('../validators/customerValidation')

exports.create = async (req, res, next) => {
    try {
        const { error, value } = createOrUpdateSchema.validate(req.body, {
            stripUnknown: true,
        })

        if (error) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                error: error,
            })
        }

        const created = await customerService.create(value)

        return res.status(201).json({
            success: true,
            message: 'Customer created successfully',
            data: created,
        })
    } catch (error) {
        next(error)
    }
}

exports.getAll = async (req, res, next) => {
    try {
        const { page, limit } = req.query

        if (!page && !limit) {
            const customers = await customerService.getAll()

            return res.status(200).json({
                success: true,
                message: 'All customers fetched successfully',
                data: customers,
            })
        }

        const { count, rows: customers } = await customerService.getAll(
            page,
            limit,
        )

        return res.status(200).json({
            success: true,
            message: 'All customers fetched successfully',
            data: customers,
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
        const customer = await customerService.getById(req.params.id)

        return res.status(200).json({
            success: true,
            message: 'Customer fetched successfully',
            data: customer,
        })
    } catch (error) {
        next(error)
    }
}

exports.update = async (req, res, next) => {
    try {
        const { error, value } = createOrUpdateSchema.validate(req.body, {
            stripUnknown: true,
        })

        if (error) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                error: error,
            })
        }

        const updated = await customerService.update(req.params.id, value)

        return res.status(200).json({
            success: true,
            message: 'Customer updated successfully',
        })
    } catch (error) {
        next(error)
    }
}

exports.delete = async (req, res, next) => {
    try {
        const { id } = req.params

        const deleted = await customerService.delete(id)

        return res.status(200).json({
            success: true,
            message: 'Customer deleted successfully',
        })
    } catch (error) {
        next(error)
    }
}
