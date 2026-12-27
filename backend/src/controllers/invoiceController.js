const invoiceService = require('../services/invoiceService')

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
