const productService = require('../services/productService')
const { createOrUpdateSchema } = require('../validators/productValidation')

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

        const product = await productService.create(value)

        return res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product,
        })
    } catch (error) {
        next(error)
    }
}

exports.getAll = async (req, res, next) => {
    try {
        const { page, limit } = req.query

        if (!page && !limit) {
            const products = await productService.getAll()

            return res.status(200).json({
                success: true,
                message: 'All products fetched successfully',
                data: products,
            })
        }

        const { count, rows: products } =
            await productService.getAllWithPagination(page, limit)

        return res.status(200).json({
            success: true,
            message: 'All products fetched successfully',
            data: products,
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
        const product = await productService.getById(req.params.id)

        return res.status(200).json({
            success: true,
            message: 'Product fetched successfully',
            data: product,
        })
    } catch (error) {
        next(error)
    }
}

exports.update = async (req, res, next) => {
    try {
        const { error, value } = createOrUpdateSchema.validate(req.body)

        if (error) {
            return res.status(400).json({
                success: false,
                message: 'validation failed',
                error: error,
            })
        }

        const updated = await productService.update(req.params.id, value)

        return res.status(200).json({
            success: true,
            message: 'Product updated successfully',
        })
    } catch (error) {
        next(error)
    }
}

exports.delete = async (req, res, next) => {
    try {
        const { id } = req.params

        const deleted = await productService.delete(id)

        return res.status(200).json({
            success: true,
            message: 'Product deleted successfully',
        })
    } catch (error) {
        next(error)
    }
}
