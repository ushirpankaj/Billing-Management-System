import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'

function Login() {
    const navigate = useNavigate()
    const { login } = useAuth()

    const [form, setForm] = useState({
        email: '',
        password: '',
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target

        setForm({
            ...form,
            [name]: value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError('')
        setLoading(true)

        try {
            await login(form.email, form.password)

            // navigate('/dashboard', { replace: true })
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    'Login failed. Please check your credentials.',
            )
        } finally {
            setLoading(false)
            setForm({
                email: '',
                password: '',
            })
        }
    }

    return (
        <div className="h-screen flex justify-center items-center">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Login</CardTitle>
                    {error && (
                        <div className="bg-red-200 text-red-500 p-3 rounded-md">
                            {error}
                        </div>
                    )}
                </CardHeader>
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <CardContent>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Email"
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                    <a
                                        href="#"
                                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                    >
                                        Forgot your password?
                                    </a>
                                </div>
                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    required
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-2">
                        <Button type="submit" className="w-full">
                            Login
                        </Button>
                        <div className="underline-offset-4 hover:underline">
                            <Link to="/register">Create an Account?</Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}

export default Login
