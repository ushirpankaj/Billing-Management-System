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

    useEffect(() => {
        if (open) {
            const defaultValues = {}

            fields.forEach((field) => {
                defaultValues[field.name] =
                    initialValues[field.name] ?? field.defaultValue ?? ''
            })

            setFormData(defaultValues)
        }
    }, [open, initialValues, fields])

    const handleChange = (name, value, type) => {
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'number' && value !== '' ? Number(value) : value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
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
                <form onSubmit={handleSubmit}>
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
