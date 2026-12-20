import { BrowserRouter, Route, Routes } from 'react-router'
import Register from './pages/Register'
import Login from './pages/Login'
import { ToastContainer } from 'react-toastify'
import { AuthProvider } from './context/AuthContext'

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <ToastContainer position="top-center" autoClose={1500} />
                <Routes>
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    )
}

export default App
