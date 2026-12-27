import api from '@/api/axios'
import AlertModal from '@/components/AlertModal'
import { generateColumns } from '@/components/data-table/columns'
import { DataTable } from '@/components/data-table/DataTable'
import DynamicFormDialog from '@/components/DynamicFormDialog'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

function Invoice() {
    const [invoices, setInvoices] = useState([])
    const [openModal, setOpenModal] = useState(false)
    const [openAlertModal, setOpenAlertModal] = useState(false)
    const [selectedDeleteItem, setSelectedDeleteItem] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [selectedInvoice, setSelectedInvoice] = useState(null)

    const fetchInvoices = async () => {
        try {
            const response = await api.get('/invoices')
            setInvoices(response.data.data)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    useEffect(() => {
        fetchInvoices()
    }, [])

    const columns = generateColumns(invoices, {
        exclude: ['id', 'createdAt', 'updatedAt'],
    })

    // Create
    const handleAdd = () => {
        setSelectedInvoice(null)
        setOpenModal(true)
    }

    // Edit
    const handleEdit = (data) => {
        setSelectedInvoice(data)
        setOpenModal(true)
    }

    // Create / Update API
    const handleSave = async (formData) => {
        try {
            setIsSubmitting(true)

            if (selectedInvoice) {
                await api.patch(`/invoices/${selectedInvoice.id}`, formData)

                toast.success('Invoice updated successfully')
            } else {
                await api.post('/invoices', formData)

                toast.success('Invoice created successfully')
            }
            setOpenModal(false)
            setSelectedInvoice(null)

            await fetchInvoices()
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    const invoiceFields = [
        {
            name: 'customer_id',
            label: 'Customer',
            type: 'select',
            placeholder: 'Enter Customer',
            required: true,
        },
        {
            name: 'customer_id',
            label: 'Customer',
            type: 'select',
            placeholder: 'Enter Customer',
            required: true,
        },
    ]

    const confirmDelete = async (data) => {
        setOpenAlertModal(true)
        setSelectedDeleteItem(data)
    }

    const handleDelete = async () => {
        try {
            const response = await api.delete(
                `/invoices/${selectedDeleteItem.id}`,
            )
            setCategories((prev) =>
                prev.filter((invoice) => invoice.id !== selectedDeleteItem.id),
            )

            toast.success('Invoice deleted successfully')
            setOpenAlertModal(false)
            setSelectedDeleteItem(null)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-5">Invoices</h1>

            <DataTable
                columns={columns}
                data={invoices}
                addButtonLabel={'Create Invoice'}
                onAdd={handleAdd}
                onEdit={handleEdit}
                onDelete={confirmDelete}
            />

            <DynamicFormDialog
                title={selectedInvoice ? 'Edit Invoice' : 'Create Invoice'}
                description={
                    selectedInvoice
                        ? 'Update the invoice information.'
                        : 'Fill in the details to create a new invoice.'
                }
                open={openModal}
                setOpen={setOpenModal}
                fields={invoiceFields}
                initialValues={selectedInvoice || {}}
                onSubmit={handleSave}
                submitLabel={selectedInvoice ? 'Update' : 'Create'}
                isSubmitting={isSubmitting}
            />

            <AlertModal
                title={'Are you absolutely sure?'}
                description={''}
                open={openAlertModal}
                setOpen={setOpenAlertModal}
                handleFunction={handleDelete}
                actionButton={'Delete'}
            />
        </div>
    )
}

export default Invoice
