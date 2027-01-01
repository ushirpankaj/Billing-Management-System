const categoryService = require('../services/categoryService')
const { createOrUpdateSchema } = require('../validators/categoryValidation')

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

        const created = await categoryService.create(value)

        return res.status(201).json({
            success: true,
            message: 'Category created successfully',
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
            const categories = await categoryService.getAll()

            return res.status(200).json({
                success: true,
                message: 'All categories fetched successfully',
                data: categories,
            })
        }

        const { count, rows: categories } =
            await categoryService.getAllWithPagination(page, limit)

        return res.status(200).json({
            success: true,
            message: 'All categories fetched successfully',
            data: categories,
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
        const category = await categoryService.getById(req.params.id)

        return res.status(200).json({
            success: true,
            message: 'Category fetched successfully',
            data: category,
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

        const updated = await categoryService.update(req.params.id, value)

        return res.status(200).json({
            success: true,
            message: 'Category updated successfully',
        })
    } catch (error) {
        next(error)
    }
}

exports.delete = async (req, res, next) => {
    try {
        const { id } = req.params

        const deleted = await categoryService.delete(id)

        return res.status(200).json({
            success: true,
            message: 'Category deleted successfully',
        })
    } catch (error) {
        next(error)
    }
}
