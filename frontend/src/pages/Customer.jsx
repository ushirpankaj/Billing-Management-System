import api from '@/api/axios'
import { generateColumns } from '@/components/data-table/columns'
import { DataTable } from '@/components/data-table/DataTable'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

function Customer() {
    const [customers, setCustomers] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('/customers')
                setCustomers(response.data.data)
            } catch (error) {
                if (error.message) {
                    toast.error(error.message)
                }
            }
        }
        fetchData()
    }, [])

    const columns = generateColumns(customers, ['createdAt', 'updatedAt'])

    return (
        <div>
            <h1 className="text-2xl font-bold mb-5">Customers</h1>

            <DataTable
                columns={columns}
                data={customers}
                addButtonLabel={'Add Customer'}
            />
        </div>
    )
}

export default Customer
