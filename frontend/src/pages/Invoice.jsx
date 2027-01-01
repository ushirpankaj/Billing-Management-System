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
    const [formData, setFormData] = useState({
        customer_id: '',
        items: [
            {
                product_id: '',
                quantity: '',
            },
        ],
    })
    const [openModal, setOpenModal] = useState(false)
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(5)
    const [totalRecords, setTotalRecords] = useState(0)

    const fetchInvoices = async () => {
        try {
            const response = await api.get('/invoices', {
                params: {
                    page,
                    limit: pageSize,
                },
            })
            setInvoices(response.data.data)
            setTotalRecords(response.data.pagination.totalRecords)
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
        // fetchCustomers()
        // fetchProducts()
    }, [page, pageSize])

    const columns = generateColumns(invoices, {
        exclude: ['customer_id', 'user_id', 'createdAt', 'updatedAt'],
    })

    // Create
    const handleAdd = () => {
        setFormData({
            customer_id: '',
            items: [
                {
                    product_id: '',
                    quantity: '',
                },
            ],
        })
        setOpenModal(true)
    }

    const handleCustomerChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            customer_id: e.target.value,
        }))
    }

    const handleProductChange = (oldProductId, e) => {
        const value = e.target.value

        setFormData((prev) => ({
            ...prev,
            items: prev.items.map((item) =>
                item.product_id === oldProductId
                    ? { ...item, product_id: value }
                    : item,
            ),
        }))
    }

    const handleQuantityChange = (productId, e) => {
        const { value } = e.target

        setFormData((prev) => ({
            ...prev,
            items: prev.items.map((item) =>
                item.product_id === productId
                    ? { ...item, quantity: value }
                    : item,
            ),
        }))
    }

    const addItem = () => {
        setFormData((prev) => ({
            ...prev,
            items: [
                ...prev.items,
                {
                    product_id: '',
                    quantity: '',
                },
            ],
        }))
    }

    const removeItem = (itemId) => {
        setFormData((prev) => ({
            ...prev,
            items: prev.items.filter((item) => item.product_id !== itemId),
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await api.post('invoices', formData)
            toast.success('Invoice created successfully')
            await fetchInvoices()
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
        setOpenModal(false)
    }

    const selectedProductIds = formData.items
        .map((item) => item.product_id)
        .filter(Boolean)

    const handleDownloadInvoice = async (item) => {
        try {
            const response = await api.get(`invoices/download/${item.id}`, {
                responseType: 'blob',
            })
            const pdfBlob = new Blob([response.data], {
                type: 'application/pdf',
            })
            const pdfUrl = URL.createObjectURL(pdfBlob)
            window.open(pdfUrl, '_blank')

            setTimeout(() => {
                URL.revokeObjectURL(pdfUrl)
            }, 60000)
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
                onDownload={handleDownloadInvoice}
                page={page}
                pageSize={pageSize}
                totalRecords={totalRecords}
                onPageChange={setPage}
                onPageSizeChange={(size) => {
                    setPageSize(size)
                    setPage(1)
                }}
            />

            <Dialog open={openModal} onOpenChange={setOpenModal}>
                <DialogContent className="sm:max-w-200 max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Create Invoice</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-2">
                        {/* Customer */}
                        <div className="grid gap-2">
                            <Label htmlFor="customer">
                                Customer <span className="text-red-500">*</span>
                            </Label>

                            <select
                                id="customer"
                                name="customer_id"
                                required
                                onChange={handleCustomerChange}
                                className="h-10 w-60 rounded-md border border-input bg-background px-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-ring"
                            >
                                <option value={formData.customer_id}>
                                    Select Customer
                                </option>

                                {customers?.map((option) => (
                                    <option key={option.id} value={option.id}>
                                        {option.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-semibold">Invoice Items</h3>

                            {formData.items.map((item, index) => (
                                <div
                                    key={index}
                                    className="grid grid-cols-1 sm:grid-cols-4 gap-3 border p-4 rounded-lg"
                                >
                                    <select
                                        id="product"
                                        required
                                        name="product_id"
                                        value={item.product_id}
                                        className="border h-8 rounded-md"
                                        onChange={(e) =>
                                            handleProductChange(
                                                item.product_id,
                                                e,
                                            )
                                        }
                                    >
                                        <option value="">Select Product</option>

                                        {products
                                            .filter(
                                                (product) =>
                                                    !selectedProductIds.includes(
                                                        String(product.id),
                                                    ) ||
                                                    String(product.id) ===
                                                        String(item.product_id),
                                            )
                                            ?.map((option) => (
                                                <option
                                                    key={option.id}
                                                    value={option.id}
                                                >
                                                    {option.name}
                                                </option>
                                            ))}
                                    </select>

                                    <Input
                                        type="number"
                                        min="1"
                                        placeholder="Quantity"
                                        name="quantity"
                                        value={item.quantity}
                                        required
                                        onChange={(e) =>
                                            handleQuantityChange(
                                                item.product_id,
                                                e,
                                            )
                                        }
                                    />

                                    <Button
                                        type="button"
                                        variant="destructive"
                                        onClick={() =>
                                            removeItem(item.product_id)
                                        }
                                        disabled={formData.items.length === 1}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            ))}

                            <Button
                                type="button"
                                variant="outline"
                                onClick={addItem}
                            >
                                + Add Item
                            </Button>
                        </div>

                        <Button type="submit">Save Invoice</Button>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default Invoice
