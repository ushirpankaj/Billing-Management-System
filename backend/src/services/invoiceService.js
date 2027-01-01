const db = require('../models')
const { Op } = require('sequelize')
const { apiError } = require('../utils/response')
const { generatePDFInvoice } = require('../utils/pdf')
const { generateInvoiceHTML } = require('../utils/htmlFormat')

exports.create = async (data, user, transaction) => {
    const customer = await db.Customer.findByPk(data.customer_id, {
        transaction,
    })

    if (!customer) {
        throw apiError(404, 'Customer not found')
    }

    const productIds = data.items.map((item) => item.product_id)

    if (productIds.length === 0) {
        throw apiError(400, 'Select atleast 1 product item')
    }

    const products = await db.Product.findAll({
        where: { id: productIds },
        transaction,
    })

    const invoice = await db.Invoice.create(
        {
            customer_id: data.customer_id,
            user_id: user.id,
            sub_total: 0,
            tax_amount: 0,
            discount: 0,
            total_amount: 0,
            discounted_price: 0,
        },
        { transaction },
    )

    const invoiceItemBody = await Promise.all(
        data.items.map(async (item) => {
            const product = products.find((p) => p.id === item.product_id)

            if (!product) {
                throw apiError(404, `Product ${product.name} not found`)
            }

            if (Number(product.stock_quantity) < item.quantity) {
                throw apiError(400, `Insufficient stock for ${product.name}`)
            }

            const data = {
                invoice_id: invoice.id,
                product_id: product.id,
                quantity: item.quantity,
                price: item.quantity * Number(product.unit_price),
                discounted_price:
                    item.quantity * Number(product.discounted_unit_price),
                tax_amount:
                    item.quantity *
                    Number(
                        product.discounted_unit_price *
                            (product.tax_rate / 100),
                    ),
                total:
                    item.quantity *
                    (Number(product.discounted_unit_price) +
                        Number(
                            product.discounted_unit_price *
                                (product.tax_rate / 100),
                        )),
            }

            await db.Product.update(
                {
                    stock_quantity:
                        Number(product.stock_quantity) - item.quantity,
                },
                { where: { id: product.id }, transaction },
            )
            return data
        }),
    )

    const invoiceItems = await db.InvoiceItem.bulkCreate(invoiceItemBody, {
        transaction,
    })

    const invoiceSubTotal = invoiceItems.reduce((sum, item) => {
        return sum + Number(item.price)
    }, 0)

    const discountedPriceTotal = invoiceItems.reduce((sum, item) => {
        return sum + Number(item.discounted_price)
    }, 0)

    const invoiceTaxAmount = invoiceItems.reduce((sum, item) => {
        return sum + Number(item.tax_amount)
    }, 0)

    await db.Invoice.update(
        {
            discounted_price: discountedPriceTotal,
            discount: invoiceSubTotal - discountedPriceTotal,
            sub_total: invoiceSubTotal,
            tax_amount: invoiceTaxAmount,
            total_amount: discountedPriceTotal + invoiceTaxAmount,
        },
        { where: { id: invoice.id }, transaction },
    )
}

exports.getAll = async (page, limit) => {
    const offset = (page - 1) * limit

    return await db.Invoice.findAndCountAll({
        order: [['updated_at', 'DESC']],
        offset: offset,
        limit: limit,
    })
}

exports.downloadInvoice = async (id, transaction) => {
    const invoice = await db.Invoice.findByPk(id, { transaction })
    const customer = await db.Customer.findByPk(invoice.customer_id, {
        transaction,
    })
    const invoiceItems = await db.InvoiceItem.findAll({
        where: { invoice_id: id },
        include: [
            {
                model: db.Product,
                as: 'product',
                required: true,
            },
        ],
        transaction,
    })

    const invoiceDetails = {
        customer: customer.toJSON(),
        invoice: invoice.toJSON(),
        invoiceItems: invoiceItems.map((item) => item.toJSON()),
    }

    const invoicePdf = await generatePDFInvoice(
        generateInvoiceHTML(invoiceDetails),
    )

    return invoicePdf
}
