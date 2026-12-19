import api from '@/api/axios'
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
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'react-toastify'

function Register() {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmpassword: '',
    })

    const [errors, setErrors] = useState({})

    const validateForm = () => {
        let newErrors = {}

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = 'Enter a valid email address'
        }

        if (form.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters'
        }

        if (form.password !== form.confirmpassword) {
            newErrors.confirmpassword = 'Passwords do not match'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        try {
            const response = await api.post('/auth/register', form)
            const data = response.data
            toast.success(data.message)

            setForm({
                name: '',
                email: '',
                password: '',
                confirmpassword: '',
            })
            navigate('/login')
        } catch (error) {
            if (error.response) {
                const status = error.response.status
                const message = error.response.data.message

                if (status === 409) {
                    toast.error(message || 'Email is already registered')
                } else {
                    toast.error(message || 'Something went wrong')
                }
            } else {
                toast.error(error.message)
            }
        }

        setErrors({})
    }

    return (
        <div className="h-screen flex justify-center items-center">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Create Account</CardTitle>
                </CardHeader>
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <CardContent>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Name"
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Email"
                                    required
                                />
                                {errors.email && (
                                    <p className="text-sm text-red-500">
                                        {errors.email}
                                    </p>
                                )}
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    required
                                />
                                {errors.password && (
                                    <p className="text-sm text-red-500">
                                        {errors.password}
                                    </p>
                                )}
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="confirmpassword">
                                    Confirm Password
                                </Label>
                                <Input
                                    id="confirmpassword"
                                    name="confirmpassword"
                                    type="password"
                                    value={form.confirmpassword}
                                    onChange={handleChange}
                                    placeholder="Confirm Password"
                                    required
                                />
                                {errors.confirmpassword && (
                                    <p className="text-sm text-red-500">
                                        {errors.confirmpassword}
                                    </p>
                                )}
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-2">
                        <Button type="submit" className="w-full">
                            Create Account
                        </Button>
                        <div>
                            Already have an Account?{' '}
                            <Link
                                to="/login"
                                className="underline-offset-4 hover:underline"
                            >
                                Login
                            </Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}

export default Register
