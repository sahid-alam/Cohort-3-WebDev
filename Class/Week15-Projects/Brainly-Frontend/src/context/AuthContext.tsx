import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
  checkAuth: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  // Initialize auth state from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken && storedToken !== 'null' && storedToken !== 'undefined') {
      setToken(storedToken);
      setIsAuthenticated(true);
    } else {
      // Clean up bad tokens
      localStorage.removeItem('token');
    }
  }, []);

  const login = (newToken: string) => {
    if (newToken && newToken !== 'null' && newToken !== 'undefined') {
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setIsAuthenticated(true);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setIsAuthenticated(false);
    navigate('/signin');
  };

  const checkAuth = (): boolean => {
    const currentToken = localStorage.getItem('token');
    return !!(currentToken && currentToken !== 'null' && currentToken !== 'undefined');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, token, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
