const Joi = require('joi')

exports.createOrUpdateSchema = Joi.object({
    category_id: Joi.string().uuid().required().messages({
        'string.guid': 'Category ID must be a valid UUID.',
        'any.required': 'Category ID is required.',
    }),

    name: Joi.string().max(100).required().messages({
        'string.max': 'Name cannot exceed 100 characters.',
        'any.required': 'Name is required.',
    }),

    description: Joi.string().required().messages({
        'any.required': 'Description is required.',
    }),

    unit_price: Joi.number().precision(2).min(0).required().messages({
        'number.min': 'Unit Price must be greater than or equal to 0.',
        'number.precision':
            'Unit Price can have a maximum of 2 decimal places.',
        'any.required': 'Unit Price is required.',
    }),

    discounted_unit_price: Joi.number()
        .precision(2)
        .min(0)
        .required()
        .messages({
            'number.min':
                'Discounted Unit Price must be greater than or equal to 0.',
            'number.precision':
                'Discounted Unit Price can have a maximum of 2 decimal places.',
            'any.required': 'Discounted Unit Price is required.',
        }),

    tax_rate: Joi.number().precision(2).min(0).max(100).required().messages({
        'number.min': 'Tax rate cannot be less than 0.',
        'number.max': 'Tax rate cannot exceed 100.',
        'number.precision': 'Tax rate can have a maximum of 2 decimal places.',
        'any.required': 'Tax rate is required.',
    }),

    stock_quantity: Joi.number().integer().min(0).required().messages({
        'number.integer': 'Stock quantity must be an integer.',
        'number.min': 'Stock quantity cannot be negative.',
        'any.required': 'Stock quantity is required.',
    }),
})
