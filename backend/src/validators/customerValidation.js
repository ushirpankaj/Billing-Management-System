const Joi = require('joi')

exports.createOrUpdateSchema = Joi.object({
    name: Joi.string().trim().max(100).required().messages({
        'string.empty': 'Name cannot be empty.',
        'string.max': 'Name cannot exceed 100 characters.',
        'any.required': 'Name is required.',
    }),

    email: Joi.string().trim().email().max(150).required().messages({
        'string.empty': 'Email cannot be empty.',
        'string.email': 'Please enter a valid email address.',
        'string.max': 'Email cannot exceed 150 characters.',
        'any.required': 'Email is required.',
    }),

    phone: Joi.string()
        .trim()
        .length(10)
        .pattern(/^[0-9]{10}$/)
        .required()
        .messages({
            'string.empty': 'Phone number cannot be empty.',
            'string.length': 'Phone number must be exactly 10 digits.',
            'string.pattern.base': 'Phone number must contain only digits.',
            'any.required': 'Phone number is required.',
        }),
})
