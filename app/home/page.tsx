import { createClient } from '@/utils/supabase/server'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react'
import { logout } from '@/app/login/actions'

export default async function HomePage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    return (
        <div className="min-h-screen bg-white text-zinc-950 font-sans selection:bg-zinc-900 selection:text-white dark:bg-zinc-950 dark:text-zinc-50">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/80">
                <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                    <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight hover:opacity-80 transition-opacity">
                        <div className="h-6 w-6 rounded-full bg-zinc-900 dark:bg-zinc-50" />
                        <span>Nexus</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                                    {user.email}
                                </span>
                                <form action={logout}>
                                    <Button variant="ghost" className="hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-medium">
                                        Sign out
                                    </Button>
                                </form>
                            </div>
                        ) : (
                            <Link href="/login">
                                <Button variant="ghost" className="hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-medium">
                                    Log in
                                </Button>
                            </Link>
                        )}
                        {!user && (
                            <Link href="/login">
                                <Button className="rounded-full bg-zinc-900 px-6 font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
                                    Get Started
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative overflow-hidden pt-24 pb-32 sm:pt-32 sm:pb-40">
                    <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
                        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }} />
                    </div>

                    <div className="container mx-auto max-w-6xl px-4 text-center">
                        <div className="mx-auto max-w-2xl">
                            <div className="mb-8 flex justify-center">
                                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                                    New Release v2.0
                                </span>
                            </div>
                            <h1 className="text-5xl font-extrabold tracking-tight text-zinc-900 sm:text-7xl dark:text-zinc-50">
                                Crafted for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Excellence</span>
                            </h1>
                            <p className="mt-8 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                                A premium foundation for your next great idea. Built with Next.js 16, Supabase, and Tailwind CSS.
                                Simplicity meets sophisticated performance.
                            </p>
                            <div className="mt-10 flex items-center justify-center gap-x-6">
                                <Link href={user ? "/home" : "/login"}>
                                    <Button size="lg" className="h-12 rounded-full px-8 text-base">
                                        Start Building <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                                <Link href="https://github.com" target="_blank">
                                    <Button variant="outline" size="lg" className="h-12 rounded-full px-8 text-base bg-transparent border-zinc-200 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                                        Documentation
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Feature Grid */}
                <section className="py-24 sm:py-32 bg-zinc-50 dark:bg-zinc-900/50">
                    <div className="container mx-auto max-w-6xl px-4">
                        <div className="mx-auto max-w-2xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">Everything you need</h2>
                            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
                                Focus on your product logic. We handle the infrastructure.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                            {/* Feature 1 */}
                            <div className="flex flex-col items-start">
                                <div className="rounded-lg bg-white p-2 shadow-sm ring-1 ring-zinc-900/5 dark:bg-zinc-900 dark:ring-white/10">
                                    <Zap className="h-6 w-6 text-indigo-600" />
                                </div>
                                <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Blazing Fast</h3>
                                <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
                                    Built on Next.js 16 Server Components for instant page loads and optimal SEO.
                                </p>
                            </div>
                            {/* Feature 2 */}
                            <div className="flex flex-col items-start">
                                <div className="rounded-lg bg-white p-2 shadow-sm ring-1 ring-zinc-900/5 dark:bg-zinc-900 dark:ring-white/10">
                                    <ShieldCheck className="h-6 w-6 text-indigo-600" />
                                </div>
                                <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Secure by Default</h3>
                                <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
                                    Enterprise-grade authentication with Row Level Security via Supabase.
                                </p>
                            </div>
                            {/* Feature 3 */}
                            <div className="flex flex-col items-start">
                                <div className="rounded-lg bg-white p-2 shadow-sm ring-1 ring-zinc-900/5 dark:bg-zinc-900 dark:ring-white/10">
                                    <CheckCircle2 className="h-6 w-6 text-indigo-600" />
                                </div>
                                <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Type Safe</h3>
                                <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
                                    End-to-end type safety with TypeScript, Zod, and database introspection.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-zinc-200 bg-white py-12 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="container mx-auto max-w-6xl px-4 flex flex-col items-center justify-center sm:flex-row sm:justify-between">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        &copy; 2024 Nexus Inc. All rights reserved.
                    </p>
                    <div className="mt-4 flex gap-6 sm:mt-0">
                        <Link href="#" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Terms</Link>
                        <Link href="#" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Privacy</Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
