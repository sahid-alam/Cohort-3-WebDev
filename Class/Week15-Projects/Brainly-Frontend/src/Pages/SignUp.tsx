import { Input } from "../Components/ui/Input"
import { Button } from "../Components/ui/Button"
import { useRef, useState } from "react"
import { BackendUrl } from "../Config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function SignUp () {
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function signup() {
        setLoading(true)
        setError(null)

        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;

        // Client-side validation
        if (!username || !password) {
            setError('Please enter both username and password')
            setLoading(false)
            return
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            setLoading(false)
            return
        }

        try {
            await axios.post(`${BackendUrl}/api/v1/signup`,
                {
                    username,
                    password
                }
            )

            // Success - redirect to signin
            navigate("/signin", { state: { message: "Account created! Please sign in." } })

        } catch (err: any) {
            console.error('Sign-up error:', err)

            if (err.response) {
                const status = err.response.status
                const message = err.response.data?.message

                if (status === 409) {
                    setError('Username already taken')
                } else if (status === 400) {
                    setError(message || 'Invalid input')
                } else {
                    setError('Server error. Please try again.')
                }
            } else if (err.request) {
                setError('Cannot connect to server. Please check your connection.')
            } else {
                setError('An unexpected error occurred')
            }
        } finally {
            setLoading(false)
        }
    }
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex justify-center items-center p-4">
            {/* Background Pattern */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>
            </div>

            {/* Main Card */}
            <div className="relative bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 w-full max-w-md p-8 space-y-6">
                {/* Header */}
                <div className="text-center space-y-2">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                            Brainly
                        </h1>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-800">Create Account</h2>
                    <p className="text-gray-600 text-sm">Join our community and start learning</p>
                </div>

                {/* Form */}
                <div className="space-y-4">
                    <Input 
                        reference={usernameRef} 
                        placeholder="Enter your username" 
                        label="Username"
                        variant="gradient"
                    />
                    <Input
                        reference={passwordRef}
                        placeholder="Create a password"
                        label="Password"
                        type="password"
                        variant="gradient"
                    />

                    {/* Error Display */}
                    {error && (
                        <div className="text-red-500 text-sm text-center p-2 bg-red-50 rounded">
                            {error}
                        </div>
                    )}

                    <div className="pt-2">
                        <Button
                            onClick={signup}
                            loading={loading}
                            variants="primary"
                            size="sm"
                            text="Create Account"
                            fullWidth={true}
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                        Already have an account?{' '}
                        <button 
                            onClick={() => navigate("/signin")}
                            className="text-purple-600 hover:text-purple-800 font-medium hover:underline transition-colors"
                        >
                            Sign in
                        </button>
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-2 -left-2 w-4 h-4 bg-purple-400 rounded-full opacity-60"></div>
                <div className="absolute -top-1 -right-3 w-2 h-2 bg-indigo-400 rounded-full opacity-60"></div>
                <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-blue-400 rounded-full opacity-60"></div>
            </div>

            {/* Additional Info Card */}
            {/* <div className="hidden lg:block absolute top-1/2 left-20 transform -translate-y-1/2 bg-white/60 backdrop-blur-sm rounded-xl p-6 max-w-xs shadow-lg">
                <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <span className="text-sm text-gray-700">Free to join</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                            </svg>
                        </div>
                        <span className="text-sm text-gray-700">Join community</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <span className="text-sm text-gray-700">Start learning</span>
                    </div>
                </div>
            </div> */}
        </div>
    )
}