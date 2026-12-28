import api from '@/api/axios'
import AlertModal from '@/components/AlertModal'
import { generateColumns } from '@/components/data-table/columns'
import { DataTable } from '@/components/data-table/DataTable'
import DynamicFormDialog from '@/components/DynamicFormDialog'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

function Invoice() {
    const [invoices, setInvoices] = useState([])
    const [customers, setCustomers] = useState([])
    const [products, setProducts] = useState([])
    const [openModal, setOpenModal] = useState(false)

    const fetchInvoices = async () => {
        try {
            const response = await api.get('/invoices')
            setInvoices(response.data.data)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    const fetchCustomers = async () => {
        try {
            const response = await api.get('/customers')
            setCustomers(response.data.data)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products')
            setProducts(response.data.data)
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    useEffect(() => {
        fetchInvoices()
        fetchCustomers()
        fetchProducts()
    }, [])

    const columns = generateColumns(invoices, {
        exclude: ['id', 'createdAt', 'updatedAt'],
    })

    // Create
    const handleAdd = () => {
        setOpenModal(true)
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-5">Invoices</h1>

            <DataTable
                columns={columns}
                data={invoices}
                addButtonLabel={'Create Invoice'}
                onAdd={handleAdd}
            />

            <Dialog open={openModal} onOpenChange={setOpenModal}>
                <DialogContent className="sm:max-w-200 max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Create Invoice</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-2">
                        {/* Customer */}
                        <div className="grid gap-2">
                            <Label htmlFor="customer">
                                Customer <span className="text-red-500">*</span>
                            </Label>

                            <select
                                id="customer"
                                required
                                onChange={(e) =>
                                    handleChange('customer_id', e.target.value)
                                }
                                className="h-10 w-60 rounded-md border border-input bg-background px-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-ring"
                            >
                                <option value="">Select Customer</option>

                                {customers?.map((option) => (
                                    <option key={option.id} value={option.id}>
                                        {option.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Product and Quantity */}
                        <form className="flex flex-col sm:flex-row gap-2 items-start sm:items-end">
                            <div className="grid gap-2">
                                <Label htmlFor="product">
                                    Product{' '}
                                    <span className="text-red-500">*</span>
                                </Label>

                                <select
                                    id="product"
                                    required
                                    onChange={(e) =>
                                        handleChange(
                                            'product_id',
                                            e.target.value,
                                        )
                                    }
                                    className="h-10 w-60 rounded-md border border-input bg-background px-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="">Select Product</option>

                                    {products?.map((option) => (
                                        <option
                                            key={option.id}
                                            value={option.id}
                                        >
                                            {option.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="quantity">
                                    Quantity{' '}
                                    <span className="text-red-500">*</span>
                                </Label>

                                <Input
                                    id="quantity"
                                    type="number"
                                    min="1"
                                    placeholder="Enter quantity"
                                    className="h-10 w-60"
                                    required
                                    onChange={(e) =>
                                        handleChange('quantity', e.target.value)
                                    }
                                />
                            </div>

                            <Button
                                type="button"
                                variant="outline"
                                className="h-10"
                            >
                                Add Product
                            </Button>
                        </form>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default Invoice
