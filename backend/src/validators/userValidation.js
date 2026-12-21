const Joi = require('joi')

exports.updateSchema = Joi.object({
    name: Joi.string().min(3).required().messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 3 characters',
        'any.required': 'Name is required',
    }),
    password: Joi.string().min(8).max(30).optional().messages({
        'string.empty': 'Password is required',
        'string.min': 'Password must be at least 8 characters',
        'string.max': 'Password cannot exceed 30 characters',
        'any.required': 'Password is required',
    }),
    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .optional()
        .messages({
            'string.empty': 'Phone number cannot be empty',
            'string.pattern.base':
                'Phone number must contain exactly 10 digits',
            'string.base': 'Phone number must be a string',
        }),
})
