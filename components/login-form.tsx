'use client'

import React, { useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2 } from "lucide-react"

import { useRouter } from 'next/navigation' // Added import

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { login, signup } from '@/app/login/actions'

const formSchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }),
})

export function LoginForm() {
    const router = useRouter() // Added hook
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [message, setMessage] = useState<string | null>(null)
    const [mode, setMode] = useState<'login' | 'signup'>('login')

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setLoading(true)
        setError(null)
        setMessage(null)

        const formData = new FormData()
        formData.append('email', values.email)
        formData.append('password', values.password)

        try {
            if (mode === 'login') {
                const result = await login(formData)
                if (result?.error) {
                    setError(result.error)
                } else if (result?.success) {
                    router.push('/home')
                }
            } else {
                const result = await signup(formData)
                if (result?.error) {
                    setError(result.error)
                } else if (result?.success) {
                    if (result.message) {
                        setMessage(result.message)
                    } else {
                        router.push('/home')
                    }
                }
            }
        } catch (e) {
            setError("An unexpected error occurred")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full max-w-sm">
            <div className="flex flex-col space-y-2 text-center mb-6">
                <h1 className="text-2xl font-semibold tracking-tight">
                    {mode === 'login' ? 'Welcome back' : 'Create an account'}
                </h1>
                <p className="text-sm text-neutral-500">
                    Enter your email below to {mode === 'login' ? 'login to your account' : 'create your account'}
                </p>
            </div>

            <div className="flex gap-2 mb-6 p-1 bg-neutral-100 rounded-lg">
                <button
                    type="button"
                    onClick={() => { setMode('login'); setError(null); setMessage(null); }}
                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${mode === 'login' ? 'bg-white shadow-sm' : 'text-neutral-500 hover:text-neutral-900'}`}
                >
                    Login
                </button>
                <button
                    type="button"
                    onClick={() => { setMode('signup'); setError(null); setMessage(null); }}
                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${mode === 'signup' ? 'bg-white shadow-sm' : 'text-neutral-500 hover:text-neutral-900'}`}
                >
                    Sign Up
                </button>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input placeholder="name@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                    <Input type="password" placeholder="••••••••" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="p-3 text-sm text-green-500 bg-green-50 rounded-md">
                            {message}
                        </div>
                    )}

                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {mode === 'login' ? 'Sign In' : 'Sign Up'}
                    </Button>
                </form>
            </Form>
        </div>
    )
}
