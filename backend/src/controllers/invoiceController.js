const invoiceService = require('../services/invoiceService')
const { createInvoiceSchema } = require('../validators/invoiceValidation')
const db = require('../models')

exports.create = async (req, res, next) => {
    const transaction = await db.sequelize.transaction()

    try {
        const { error, value } = createInvoiceSchema.validate(req.body)

        if (error) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                error: error,
            })
        }

        const invoice = await invoiceService.create(
            value,
            req.user,
            transaction,
        )

        await transaction.commit()

        return res.status(201).json({
            success: true,
            message: 'Invoice created successfully',
            data: invoice,
        })
    } catch (error) {
        await transaction.rollback()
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

exports.downloadInvoice = async (req, res, next) => {
    const transaction = await db.sequelize.transaction()
    try {
        const invoicePdf = await invoiceService.downloadInvoice(
            req.params.id,
            transaction,
        )

        res.setHeader('Content-Type', 'application/pdf')
        res.setHeader('Content-Disposition', 'inline; filename="invoice.pdf"')
        res.setHeader('Content-Length', invoicePdf.length)

        await transaction.commit()

        return res.status(200).send(invoicePdf)
    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}
