import {
    ChartColumn,
    ChevronFirst,
    ChevronLast,
    LayoutGrid,
    LogOut,
    ReceiptText,
    ShoppingCart,
    User,
    Users,
} from 'lucide-react'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import AlertModal from './AlertModal'
import { toast } from 'react-toastify'
import api from '@/api/axios'

function Navbar() {
    const [expanded, setExpanded] = useState(false)
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    function confirmLogout() {
        setOpen(true)
    }

    async function handleLogout() {
        try {
            const response = await api.post('/auth/logout')

            toast.success('Logout Successfully')
            navigate('/login', { replace: true })
        } catch (error) {
            toast.error(error.message)
            console.error('Error : ', error)
        }
    }

    return (
        <div>
            <nav
                className={`h-screen shadow-sm transition-all duration-300 ${
                    expanded ? 'w-50' : 'w-16'
                }`}
            >
                <button
                    onClick={() => setExpanded(!expanded)}
                    className={` flex items-center gap-3 hover:bg-gray-900 hover:text-gray-300 p-3 ${
                        expanded ? 'w-16' : 'justify-center w-full'
                    }`}
                >
                    {expanded ? <ChevronFirst /> : <ChevronLast />}
                </button>

                {navData.map((data) =>
                    data.name === 'Logout' ? (
                        <button
                            className={`w-full flex items-center gap-3 hover:bg-gray-900 hover:text-gray-300 p-3 ${
                                expanded ? '' : 'justify-center'
                            }`}
                            key={data.id}
                            onClick={confirmLogout}
                        >
                            {data.icon}
                            {expanded && <span>{data.name}</span>}
                        </button>
                    ) : (
                        <Link to={data.link} key={data.id}>
                            <button
                                className={`w-full flex items-center gap-3 hover:bg-gray-900 hover:text-gray-300 p-3 ${
                                    expanded ? '' : 'justify-center'
                                }`}
                            >
                                {data.icon}
                                {expanded && <span>{data.name}</span>}
                            </button>
                        </Link>
                    ),
                )}
            </nav>
            <AlertModal
                title={'Are you sure you want to logout?'}
                description={''}
                open={open}
                setOpen={setOpen}
                handleFunction={handleLogout}
                actionButton={'Logout'}
            />
        </div>
    )
}

const navData = [
    {
        id: 1,
        name: 'Dashboard',
        link: '/dashboard',
        icon: <LayoutGrid />,
    },
    {
        id: 2,
        name: 'Cutomer',
        link: '/customers',
        icon: <Users />,
    },
    {
        id: 3,
        name: 'Category',
        link: 'categories',
        icon: <ChartColumn />,
    },
    {
        id: 4,
        name: 'Product',
        link: '/products',
        icon: <ShoppingCart />,
    },
    {
        id: 5,
        name: 'User',
        link: '/users',
        icon: <User />,
    },
    {
        id: 6,
        name: 'Invoice',
        link: 'invoices',
        icon: <ReceiptText />,
    },
    {
        id: 7,
        name: 'Logout',
        icon: <LogOut />,
    },
]

export default Navbar
