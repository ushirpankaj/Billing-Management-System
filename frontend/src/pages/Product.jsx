import api from '@/api/axios'
import AlertModal from '@/components/AlertModal'
import { generateColumns } from '@/components/data-table/columns'
import { DataTable } from '@/components/data-table/DataTable'
import DynamicFormDialog from '@/components/DynamicFormDialog'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

function Product() {
    const [products, setProducts] = useState([])
    const [openModal, setOpenModal] = useState(false)
    const [openAlertModal, setOpenAlertModal] = useState(false)
    const [selectedDeleteItem, setSelectedDeleteItem] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [categories, setCategories] = useState([])
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(5)
    const [totalRecords, setTotalRecords] = useState(0)

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products', {
                params: {
                    page,
                    limit: pageSize,
                },
            })
            setProducts(response.data.data)
            setTotalRecords(response.data.pagination.totalRecords)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories')

            const filteredCategories = response.data.data.map((data) => ({
                value: data.id,
                label: data.name,
            }))
            setCategories(filteredCategories)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    useEffect(() => {
        fetchProducts()
        fetchCategories()
    }, [page, pageSize])

    const columns = generateColumns(products, {
        exclude: ['id', 'category_id', 'createdAt', 'updatedAt'],
        nested: { category: 'name' },
    })

    // Create
    const handleAdd = () => {
        setSelectedProduct(null)
        setOpenModal(true)
    }

    // Edit
    const handleEdit = (data) => {
        setSelectedProduct(data)
        setOpenModal(true)
    }

    // Create / Update API
    const handleSave = async (formData) => {
        try {
            setIsSubmitting(true)

            if (selectedProduct) {
                await api.patch(`/products/${selectedProduct.id}`, formData)

                toast.success('Product updated successfully')
            } else {
                await api.post('/products', formData)

                toast.success('Product created successfully')
            }
            setOpenModal(false)
            setSelectedProduct(null)

            await fetchProducts()
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    const productFields = [
        {
            name: 'name',
            label: 'Product Name',
            type: 'text',
            placeholder: 'Enter product name',
            required: true,
        },
        {
            name: 'description',
            label: 'Description',
            type: 'textarea',
            placeholder: 'Enter product description',
            required: true,
        },
        {
            name: 'category_id',
            label: 'Category',
            type: 'select',
            placeholder: 'Enter category',
            required: true,
            options: categories,
        },
        {
            name: 'unit_price',
            label: 'Unit Price',
            type: 'number',
            placeholder: 'Enter product price',
            required: true,
        },
        {
            name: 'discounted_unit_price',
            label: 'Discounted Unit Price',
            type: 'number',
            placeholder: 'Enter discounted product price',
            required: true,
        },
        {
            name: 'tax_rate',
            label: 'Tax Rate',
            type: 'number',
            placeholder: 'Enter tax rate',
            required: true,
        },
        {
            name: 'stock_quantity',
            label: 'Stock Quantity',
            type: 'number',
            placeholder: 'Enter stock quantity',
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
                `/products/${selectedDeleteItem.id}`,
            )
            setProducts((prev) =>
                prev.filter((product) => product.id !== selectedDeleteItem.id),
            )

            toast.success('Product deleted successfully')
            setOpenAlertModal(false)
            setSelectedDeleteItem(null)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-5">Products</h1>

            <DataTable
                columns={columns}
                data={products}
                addButtonLabel={'Add Product'}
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
                title={selectedProduct ? 'Edit Product' : 'Create Product'}
                description={
                    selectedProduct
                        ? 'Update the product information.'
                        : 'Fill in the details to create a new product.'
                }
                open={openModal}
                setOpen={setOpenModal}
                fields={productFields}
                initialValues={selectedProduct || {}}
                onSubmit={handleSave}
                submitLabel={selectedProduct ? 'Update' : 'Create'}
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

export default Product
