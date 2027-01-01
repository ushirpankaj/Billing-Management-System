import api from '@/api/axios'
import AlertModal from '@/components/AlertModal'
import { generateColumns } from '@/components/data-table/columns'
import { DataTable } from '@/components/data-table/DataTable'
import DynamicFormDialog from '@/components/DynamicFormDialog'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

function Customer() {
    const [customers, setCustomers] = useState([])
    const [openModal, setOpenModal] = useState(false)
    const [openAlertModal, setOpenAlertModal] = useState(false)
    const [selectedDeleteItem, setSelectedDeleteItem] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [selectedCustomer, setSelectedCustomer] = useState(null)
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(5)
    const [totalRecords, setTotalRecords] = useState(0)

    const fetchCustomers = async () => {
        try {
            const response = await api.get('/customers', {
                params: {
                    page: page,
                    limit: pageSize,
                },
            })
            setCustomers(response.data.data)
            setTotalRecords(response.data.pagination.totalRecords)
        } catch (error) {
            if (error.message) {
                toast.error(error.response?.data?.message || error.message)
            }
        }
    }

    useEffect(() => {
        fetchCustomers()
    }, [page, pageSize])

    const columns = generateColumns(customers, {
        exclude: ['id', 'createdAt', 'updatedAt'],
    })

    // Create
    const handleAdd = () => {
        setSelectedCustomer(null)
        setOpenModal(true)
    }

    // Edit
    const handleEdit = (data) => {
        setSelectedCustomer(data)
        setOpenModal(true)
    }

    // Create / Update API
    const handleSave = async (formData) => {
        try {
            setIsSubmitting(true)

            if (selectedCustomer) {
                await api.patch(`/customers/${selectedCustomer.id}`, formData)

                toast.success('Customer updated successfully')
            } else {
                await api.post('/customers', formData)

                toast.success('Customer created successfully')
            }
            setOpenModal(false)
            setSelectedCustomer(null)

            await fetchCustomers()
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    const customerFields = [
        {
            name: 'name',
            label: 'Name',
            type: 'text',
            placeholder: 'Enter customer name',
            required: true,
        },
        {
            name: 'email',
            label: 'Email',
            type: 'text',
            placeholder: 'Enter customer email',
            required: true,
        },
        {
            name: 'phone',
            label: 'Phone Number',
            type: 'tel',
            placeholder: 'Enter phone number',
            required: true,
            validation: {
                minLength: 10,
                maxLength: 10,
                pattern: /^\d{10}$/,
                patternMessage: 'Enter exactly 10 digits',
            },
        },
    ]

    const confirmDelete = async (data) => {
        setOpenAlertModal(true)
        setSelectedDeleteItem(data)
    }

    const handleDelete = async () => {
        try {
            const response = await api.delete(
                `/customers/${selectedDeleteItem.id}`,
            )
            setCustomers((prev) =>
                prev.filter(
                    (customer) => customer.id !== selectedDeleteItem.id,
                ),
            )

            toast.success('Customer deleted successfully')
            setOpenAlertModal(false)
            setSelectedDeleteItem(null)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-5">Customers</h1>

            <DataTable
                columns={columns}
                data={customers}
                addButtonLabel={'Add Customer'}
                onAdd={handleAdd}
                onEdit={handleEdit}
                onDelete={confirmDelete}
                page={page}
                pageSize={pageSize}
                totalRecords={totalRecords}
                onPageChange={setPage}
                onPageSizeChange={(size) => {
                    setPageSize(size)
                    setPage(1)
                }}
            />
            <DynamicFormDialog
                title={selectedCustomer ? 'Edit Customer' : 'Create Customer'}
                description={
                    selectedCustomer
                        ? 'Update the customer information.'
                        : 'Fill in the details to create a new customer.'
                }
                open={openModal}
                setOpen={setOpenModal}
                fields={customerFields}
                initialValues={selectedCustomer || {}}
                onSubmit={handleSave}
                submitLabel={selectedCustomer ? 'Update' : 'Create'}
                isSubmitting={isSubmitting}
            />
            <AlertModal
                title={'Are you absolutely sure?'}
                description={''}
                open={openAlertModal}
                setOpen={setOpenAlertModal}
                handleFunction={handleDelete}
                actionButton={'delete'}
            />
        </div>
    )
}

export default Customer
