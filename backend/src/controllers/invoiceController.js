const invoiceService = require('../services/invoiceService')
const { createInvoiceSchema } = require('../validators/invoiceValidation')

exports.create = async (req, res, next) => {
    try {
        const { error, value } = createInvoiceSchema.validate(req.body)

        if (error) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                error: error,
            })
        }

        const invoice = await invoiceService.create(value, req.user)

        return res.status(201).json({
            success: true,
            message: 'Invoice created successfully',
            data: invoice,
        })
    } catch (error) {
        next(error)
    }
}

exports.getAll = async (req, res, next) => {
    try {
        const invoices = await invoiceService.getAll()

        return res.status(200).json({
            success: true,
            message: 'All invoices fetched successfully',
            data: invoices,
        })
    } catch (error) {
        next(error)
    }
}
