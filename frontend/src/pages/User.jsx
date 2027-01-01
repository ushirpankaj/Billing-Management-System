import api from '@/api/axios'
import AlertModal from '@/components/AlertModal'
import { generateColumns } from '@/components/data-table/columns'
import { DataTable } from '@/components/data-table/DataTable'
import DynamicFormDialog from '@/components/DynamicFormDialog'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

function User() {
    const [users, setUsers] = useState([])
    const [openModal, setOpenModal] = useState(false)
    const [openAlertModal, setOpenAlertModal] = useState(false)
    const [selectedDeleteItem, setSelectedDeleteItem] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [selectedUser, setSelectedUser] = useState(null)
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(5)
    const [totalRecords, setTotalRecords] = useState(0)

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users', {
                params: {
                    page,
                    limit: pageSize,
                },
            })
            setUsers(response.data.data)
            setTotalRecords(response.data.pagination.totalRecords)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [page, pageSize])

    const columns = generateColumns(users, {
        exclude: ['id', 'password_hash', 'createdAt', 'updatedAt'],
    })

    // Create
    const handleAdd = () => {
        setSelectedUser(null)
        setOpenModal(true)
    }

    // Edit
    const handleEdit = (data) => {
        setSelectedUser(data)
        setOpenModal(true)
    }

    // Create / Update API
    const handleSave = async (formData) => {
        try {
            setIsSubmitting(true)
            formData.phone = String(formData.phone)

            if (selectedUser) {
                await api.patch(`/users/${selectedUser.id}`, formData)

                toast.success('User updated successfully')
            } else {
                await api.post('/users', formData)

                toast.success('User created successfully')
            }
            setOpenModal(false)
            setSelectedUser(null)

            await fetchUsers()
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    const userFields = [
        {
            name: 'name',
            label: 'Name',
            type: 'text',
            placeholder: 'Enter user name',
            required: true,
        },
        {
            name: 'password_hash',
            label: 'Password',
            type: 'password',
            placeholder: 'Enter user name',
            required: true,
        },
        {
            name: 'email',
            label: 'Email',
            type: 'text',
            placeholder: 'Enter user email',
            required: true,
            disabled: selectedUser,
        },
        {
            name: 'phone',
            label: 'Phone Number',
            type: 'tel',
            placeholder: 'Enter phone number',
            validation: {
                minLength: 10,
                maxLength: 10,
                pattern: /^\d{10}$/,
                patternMessage: 'Enter exactly 10 digits',
            },
        },
        {
            name: 'role',
            label: 'Role',
            type: 'select',
            placeholder: 'Select Role',
            options: [
                {
                    value: 'superadmin',
                    label: 'Superadmin',
                },
                {
                    value: 'admin',
                    label: 'Admin',
                },
            ],
            required: true,
        },
    ]

    const confirmDelete = async (data) => {
        setOpenAlertModal(true)
        setSelectedDeleteItem(data)
    }

    const handleDelete = async () => {
        try {
            const response = await api.delete(`/users/${selectedDeleteItem.id}`)
            setUsers((prev) =>
                prev.filter((user) => user.id !== selectedDeleteItem.id),
            )

            toast.success('User deleted successfully')
            setOpenAlertModal(false)
            setSelectedDeleteItem(null)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-5">Users</h1>

            <DataTable
                columns={columns}
                data={users}
                addButtonLabel={'Add User'}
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
                title={selectedUser ? 'Edit User' : 'Create User'}
                description={
                    selectedUser
                        ? 'Update the user information.'
                        : 'Fill in the details to create a new user.'
                }
                open={openModal}
                setOpen={setOpenModal}
                fields={userFields}
                initialValues={selectedUser || {}}
                onSubmit={handleSave}
                submitLabel={selectedUser ? 'Update' : 'Create'}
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

export default User
