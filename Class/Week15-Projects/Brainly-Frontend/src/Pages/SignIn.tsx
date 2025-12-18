import { Input } from "../Components/ui/Input"
import { Button } from "../Components/ui/Button"
import { useRef, useState } from "react";
import axios from "axios";
import { BackendUrl } from "../Config";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function SignIn () {
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate()
    const location = useLocation()
    const { login } = useAuth()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleGoogleLogin = () => {
        // Redirect to backend Google OAuth
        window.location.href = `${BackendUrl}/api/v1/auth/google`;
    };

    async function signin() {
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

        try {
            const response = await axios.post(`${BackendUrl}/api/v1/signin`,
                {
                    username,
                    password
                }
            )

            // Validate token exists
            const jwt = response.data.token
            if (!jwt) {
                setError('Login failed: No token received')
                setLoading(false)
                return
            }

            // Store token via AuthContext
            login(jwt)

            // Redirect to attempted location or dashboard
            const from = location.state?.from?.pathname || "/dashboard"
            navigate(from, { replace: true })

        } catch (err: any) {
            console.error('Sign-in error:', err)

            if (err.response) {
                // Backend returned error response
                const status = err.response.status
                const message = err.response.data?.message || 'Login failed'

                if (status === 401) {
                    setError('Invalid username or password')
                } else if (status === 400) {
                    setError(message)
                } else {
                    setError('Server error. Please try again.')
                }
            } else if (err.request) {
                // Network error
                setError('Cannot connect to server. Please check your connection.')
            } else {
                setError('An unexpected error occurred')
            }
        } finally {
            setLoading(false)
        }
    }
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-100 flex justify-center items-center p-4">
            {/* Background Pattern */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-500"></div>
                <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1500"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse"></div>
            </div>

            {/* Main Card */}
            <div className="relative bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 w-full max-w-md p-8 space-y-6">
                {/* Header */}
                <div className="text-center space-y-2">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            Brainly
                        </h1>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-800">Welcome Back</h2>
                    <p className="text-gray-600 text-sm">Sign in to continue your learning journey</p>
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
                        placeholder="Enter your password" 
                        label="Password"
                        type="password"
                        variant="gradient"
                    />
                    
                    {/* Forgot Password */}
                    <div className="flex justify-end">
                        <button className="text-sm text-indigo-600 hover:text-indigo-800 hover:underline transition-colors">
                            Forgot password?
                        </button>
                    </div>

                    {/* Error Display */}
                    {error && (
                        <div className="text-red-500 text-sm text-center p-2 bg-red-50 rounded">
                            {error}
                        </div>
                    )}

                    <div className="pt-2">
                        <Button
                            onClick={signin}
                            loading={loading}
                            variants="primary"
                            size="sm"
                            text="Sign In"
                            fullWidth={true}
                        />
                    </div>
                </div>

                {/* Divider */}
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">or</span>
                    </div>
                </div>

                {/* Social Login Options */}
                <div className="space-y-3">
                    <button
                        onClick={handleGoogleLogin}
                        className="w-full flex items-center justify-center px-4 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md">
                        <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Continue with Google
                    </button>
                </div>

                {/* Footer */}
                <div className="text-center pt-4">
                    <p className="text-sm text-gray-600">
                        Don't have an account?{' '}
                        <button 
                            onClick={() => navigate("/signup")}
                            className="text-indigo-600 hover:text-indigo-800 font-medium hover:underline transition-colors"
                        >
                            Sign up
                        </button>
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-indigo-400 rounded-full opacity-60"></div>
                <div className="absolute -top-1 -left-3 w-2 h-2 bg-purple-400 rounded-full opacity-60"></div>
                <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-blue-400 rounded-full opacity-60"></div>
            </div>

            {/* Welcome Message */}
            {/* <div className="hidden lg:block absolute top-1/2 right-20 transform -translate-y-1/2 bg-white/60 backdrop-blur-sm rounded-xl p-6 max-w-xs shadow-lg">
                <div className="space-y-4">
                    <div className="text-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-2">Welcome Back!</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Continue your learning journey with access to thousands of study materials and expert help.
                        </p>
                    </div>
                    
                    <div className="space-y-2 pt-2 border-t border-gray-200">
                        <div className="flex items-center text-xs text-gray-600">
                            <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                            <span>Secure login</span>
                        </div>
                        <div className="flex items-center text-xs text-gray-600">
                            <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                            <span>Access your dashboard</span>
                        </div>
                        <div className="flex items-center text-xs text-gray-600">
                            <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                            <span>Continue learning</span>
                        </div>
                    </div>
                </div>
            </div> */}
        </div>
    )
}