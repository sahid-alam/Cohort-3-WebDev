import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    if (error) {
      console.error('OAuth error:', error);
      navigate('/signin?error=' + error);
      return;
    }

    if (token) {
      // Store token and redirect to dashboard
      login(token);
      navigate('/dashboard');
    } else {
      navigate('/signin?error=no_token');
    }
  }, [searchParams, navigate, login]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-100">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto"></div>
        </div>
        <p className="mt-6 text-lg text-gray-700 font-medium">Completing sign in...</p>
        <p className="mt-2 text-sm text-gray-500">Please wait while we authenticate you</p>
      </div>
    </div>
  );
}
