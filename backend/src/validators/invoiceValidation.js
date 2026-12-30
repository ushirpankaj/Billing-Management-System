const Joi = require('joi')

exports.createInvoiceSchema = Joi.object({
    customer_id: Joi.string()
        .guid({ version: ['uuidv4'] })
        .required()
        .messages({
            'string.guid': 'Please select a valid customer',
            'any.required': 'Customer is required',
            'string.empty': 'Customer is required',
        }),

    items: Joi.array()
        .items(
            Joi.object({
                product_id: Joi.string()
                    .guid({ version: ['uuidv4'] })
                    .required()
                    .messages({
                        'string.guid': 'Please select a valid product',
                        'any.required': 'Product is required',
                        'string.empty': 'Product is required',
                    }),

                quantity: Joi.number().integer().min(1).required().messages({
                    'number.base': 'Quantity must be a number',
                    'number.min': 'Quantity must be at least 1',
                    'number.integer': 'Quantity must be a whole number',
                    'any.required': 'Quantity is required',
                }),
            }),
        )
        .min(1)
        .required()
        .messages({
            'array.min': 'At least one product is required',
            'any.required': 'Invoice items are required',
        }),
})
