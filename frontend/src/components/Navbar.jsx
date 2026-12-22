import {
    ChartColumn,
    ChevronFirst,
    ChevronLast,
    LayoutGrid,
    ShoppingCart,
    User,
    Users,
} from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router'
import logo from '../assets/logo.webp'

function Navbar() {
    const [expanded, setExpanded] = useState(false)
    return (
        <nav
            className={`h-screen shadow-sm transition-all duration-300 ${
                expanded ? 'w-50' : 'w-16'
            }`}
        >
            <button
                onClick={() => setExpanded(!expanded)}
                className={` flex items-center gap-3 hover:bg-black hover:text-white p-3 ${
                    expanded ? 'w-16' : 'justify-center w-full'
                }`}
            >
                {expanded ? <ChevronFirst /> : <ChevronLast />}
            </button>

            {navData.map((data) => (
                <Link to={data.link} key={data.id}>
                    <button
                        className={`w-full flex items-center gap-3 hover:bg-black hover:text-white p-3 ${
                            expanded ? '' : 'justify-center'
                        }`}
                    >
                        {data.icon}
                        {expanded && <span>{data.name}</span>}
                    </button>
                </Link>
            ))}
        </nav>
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
]

export default Navbar
