import React, { useEffect, useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from './ui/dialog'
import { Label } from './ui/label'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'

function DynamicFormDialog({
    title,
    description,
    open,
    setOpen,
    fields = [],
    initialValues = {},
    onSubmit,
    submitLabel = 'Save',
    isSubmitting = false,
}) {
    const [formData, setFormData] = useState({})
    const [errors, setErrors] = useState({})

    useEffect(() => {
        if (open) {
            const defaultValues = {}

            fields.forEach((field) => {
                defaultValues[field.name] =
                    initialValues[field.name] ?? field.defaultValue ?? ''
            })

            setFormData(defaultValues)
            setErrors({})
        }
    }, [open, initialValues, fields])

    const handleChange = (name, value, type) => {
        if (type === 'tel') {
            value = value.replace(/\D/g, '')
        }
        const updatedValue =
            type === 'number' && value !== '' ? Number(value) : value

        setFormData((prev) => ({
            ...prev,
            [name]: updatedValue,
        }))

        setErrors((prev) => ({
            ...prev,
            [name]: '',
        }))
    }

    const validateForm = () => {
        const newErrors = {}

        fields.forEach((field) => {
            const value = formData[field.name]
            const rules = field.validation || {}

            // Required validation
            if (field.required) {
                if (
                    field.type === 'checkbox'
                        ? !value
                        : value === '' || value === null || value === undefined
                ) {
                    newErrors[field.name] = `${field.label} is required`
                    return
                }
            }

            // Skip optional empty fields
            if (value === '' || value === null || value === undefined) {
                return
            }

            // Minimum length
            if (rules.minLength && String(value).length < rules.minLength) {
                newErrors[field.name] =
                    `Minimum ${rules.minLength} characters required`
            }

            // Maximum length
            if (rules.maxLength && String(value).length > rules.maxLength) {
                newErrors[field.name] =
                    `Maximum ${rules.maxLength} characters allowed`
            }

            // Minimum number
            if (rules.min !== undefined && Number(value) < rules.min) {
                newErrors[field.name] = `Minimum value should be ${rules.min}`
            }

            // Maximum number
            if (rules.max !== undefined && Number(value) > rules.max) {
                newErrors[field.name] = `Maximum value should be ${rules.max}`
            }

            // Email validation
            if (
                field.type === 'email' &&
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
            ) {
                newErrors[field.name] = 'Enter a valid email address'
            }

            // Custom validation
            if (rules.pattern && !rules.pattern.test(String(value))) {
                newErrors[field.name] = rules.patternMessage || 'Invalid format'
            }

            if (rules.validate) {
                const customError = rules.validate(value, formData)

                if (customError) {
                    newErrors[field.name] = customError
                }
            }
        })

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const isValid = validateForm()

        if (!isValid) return

        await onSubmit(formData)
    }

    const renderField = (field) => {
        const value = formData[field.name] ?? ''

        switch (field.type) {
            case 'textarea':
                return (
                    <Textarea
                        id={field.name}
                        placeholder={field.placeholder}
                        value={value}
                        required={field.required}
                        disabled={field.disabled}
                        rows={field.rows || 3}
                        onChange={(e) =>
                            handleChange(field.name, e.target.value)
                        }
                    />
                )

            case 'select':
                return (
                    <select
                        id={field.name}
                        value={value}
                        required={field.required}
                        disabled={field.disabled}
                        onChange={(e) =>
                            handleChange(field.name, e.target.value)
                        }
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                        <option value="">
                            {field.placeholder || 'Select option'}
                        </option>

                        {field.options?.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                )

            case 'checkbox':
                return (
                    <input
                        id={field.name}
                        type="checkbox"
                        checked={Boolean(value)}
                        disabled={field.disabled}
                        onChange={(e) =>
                            handleChange(field.name, e.target.checked)
                        }
                        className="h-4 w-4"
                    />
                )

            default:
                return (
                    <Input
                        id={field.name}
                        type={field.type || 'text'}
                        placeholder={field.placeholder}
                        value={value}
                        required={field.required}
                        disabled={field.disabled}
                        min={field.min}
                        max={field.max}
                        onChange={(e) =>
                            handleChange(field.name, e.target.value, field.type)
                        }
                    />
                )
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} noValidate>
                    <div className="grid gap-4 py-4">
                        {fields.map((field) => (
                            <div key={field.name} className="grid gap-2">
                                <Label htmlFor={field.name}>
                                    {field.label}

                                    {field.required && (
                                        <span className="text-red-500"> *</span>
                                    )}
                                </Label>

                                {renderField(field)}

                                {errors[field.name] && (
                                    <p className="text-sm text-red-500">
                                        {errors[field.name]}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            disabled={isSubmitting}
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : submitLabel}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default DynamicFormDialog
