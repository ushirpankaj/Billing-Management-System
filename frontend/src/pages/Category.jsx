import api from '@/api/axios'
import { generateColumns } from '@/components/data-table/columns'
import { DataTable } from '@/components/data-table/DataTable'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import AlertModal from '@/components/AlertModal'

function Category() {
    const [categories, setCategories] = useState([])
    const [open, setOpen] = useState(false)
    const [selectedDeleteItem, setSelectedDeleteItem] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('/categories')
                setCategories(response.data.data)
            } catch (error) {
                toast.error(error.message)
            }
        }
        fetchData()
    }, [])

    const columns = generateColumns(categories, [
        'id',
        'createdAt',
        'updatedAt',
    ])

    const handleAdd = () => {}

    const confirmDelete = async (data) => {
        setOpen(true)
        setSelectedDeleteItem(data)
    }

    const handleDelete = async () => {
        try {
            const response = await api.delete(
                `/categories/${selectedDeleteItem.id}`,
            )
            console.log('response : ', response)
            setCategories((prev) =>
                prev.filter(
                    (category) => category.id !== selectedDeleteItem.id,
                ),
            )

            toast.success('Category deleted successfully')
            setOpen(false)
            setSelectedDeleteItem(null)
        } catch (error) {
            toast.error(error.message)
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
                onDelete={confirmDelete}
            />
            <AlertModal
                title={'Are you absolutely sure?'}
                description={''}
                open={open}
                setOpen={setOpen}
                handleDelete={handleDelete}
            />
        </div>
    )
}

export default Category
