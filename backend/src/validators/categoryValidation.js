const Joi = require('joi')

exports.createOrUpdateSchema = Joi.object({
    name: Joi.string().trim().max(100).required().messages({
        'string.empty': 'Category name cannot be empty.',
        'string.max': 'Category name cannot exceed 100 characters.',
        'any.required': 'Category name is required.',
    }),

    description: Joi.string().trim().required().messages({
        'string.empty': 'Description cannot be empty.',
        'any.required': 'Description is required.',
    }),
})
