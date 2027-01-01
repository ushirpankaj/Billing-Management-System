import api from '@/api/axios'
import { generateColumns } from '@/components/data-table/columns'
import { DataTable } from '@/components/data-table/DataTable'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import AlertModal from '@/components/AlertModal'
import DynamicFormDialog from '@/components/DynamicFormDialog'

function Category() {
    const [categories, setCategories] = useState([])
    const [openModal, setOpenModal] = useState(false)
    const [openAlertModal, setOpenAlertModal] = useState(false)
    const [selectedDeleteItem, setSelectedDeleteItem] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState(null)
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(5)
    const [totalRecords, setTotalRecords] = useState(0)

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories', {
                params: { page, limit: pageSize },
            })
            setCategories(response.data.data)
            setTotalRecords(response.data.pagination.totalRecords)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    useEffect(() => {
        fetchCategories()
    }, [page, pageSize])

    const columns = generateColumns(categories, {
        exclude: ['id', 'createdAt', 'updatedAt'],
    })

    // Create
    const handleAdd = () => {
        setSelectedCategory(null)
        setOpenModal(true)
    }

    // Edit
    const handleEdit = (data) => {
        setSelectedCategory(data)
        setOpenModal(true)
    }

    // Create / Update API
    const handleSave = async (formData) => {
        try {
            setIsSubmitting(true)

            if (selectedCategory) {
                await api.patch(`/categories/${selectedCategory.id}`, formData)

                toast.success('Category updated successfully')
            } else {
                await api.post('/categories', formData)

                toast.success('Category created successfully')
            }
            setOpenModal(false)
            setSelectedCategory(null)

            await fetchCategories()
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    const categoryFields = [
        {
            name: 'name',
            label: 'Category Name',
            type: 'text',
            placeholder: 'Enter category name',
            required: true,
        },
        {
            name: 'description',
            label: 'Description',
            type: 'textarea',
            placeholder: 'Enter category description',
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
                `/categories/${selectedDeleteItem.id}`,
            )
            setCategories((prev) =>
                prev.filter(
                    (category) => category.id !== selectedDeleteItem.id,
                ),
            )

            toast.success('Category deleted successfully')
            setOpenAlertModal(false)
            setSelectedDeleteItem(null)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-5">Categories</h1>

            <DataTable
                columns={columns}
                data={categories}
                addButtonLabel={'Add Category'}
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
                title={selectedCategory ? 'Edit Category' : 'Create Category'}
                description={
                    selectedCategory
                        ? 'Update the category information.'
                        : 'Fill in the details to create a new category.'
                }
                open={openModal}
                setOpen={setOpenModal}
                fields={categoryFields}
                initialValues={selectedCategory || {}}
                onSubmit={handleSave}
                submitLabel={selectedCategory ? 'Update' : 'Create'}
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

export default Category
