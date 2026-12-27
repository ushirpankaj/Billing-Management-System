const Joi = require('joi')

exports.createOrUpdateSchema = Joi.object({
    name: Joi.string().min(3).required().messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 3 characters',
        'any.required': 'Name is required',
    }),
    email: Joi.string().email().required().messages({
        'string.empty': 'Email is required',
        'string.email': 'Please enter a valid email address',
        'any.required': 'Email is required',
    }),
    password_hash: Joi.string().min(8).messages({
        'string.empty': 'Password is required',
        'string.min': 'Password must be at least 8 characters',
        'any.required': 'Password is required',
    }),
    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .allow('')
        .optional()
        .messages({
            'string.pattern.base':
                'Phone number must contain exactly 10 digits',
            'string.base': 'Phone number must be a string',
        }),
    role: Joi.string().valid('admin', 'superadmin').required().messages({
        'string.empty': 'Role is required',
        'any.only': 'Role must be either admin or superadmin',
        'any.required': 'Role is required',
    }),
})
