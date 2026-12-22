import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router'

function Layout() {
    return (
        <div className="flex min-h-screen">
            <Navbar />
            <div className="flex flex-col flex-1 min-w-0">
                <main className="flex-1 p-5 bg-gray-50">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </div>
    )
}

export default Layout
