import api from '@/api/axios'
import { generateColumns } from '@/components/data-table/columns'
import { DataTable } from '@/components/data-table/DataTable'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

function Category() {
    const [categories, setCategories] = useState([])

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

    return (
        <div>
            <h1 className="text-2xl font-bold mb-5">Categories</h1>

            <DataTable
                columns={columns}
                data={categories}
                addButtonLabel={'Add Category'}
                onAdd={handleAdd}
            />
        </div>
    )
}

export default Category
