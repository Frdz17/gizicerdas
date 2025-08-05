// contexts/AuthContext.tsx
import { createContext, useContext, useState } from 'react';

interface AuthState {
  token: string | null;
  userType: 'parent' | 'employee' | null;
  userData: any | null;
}

interface AuthContextType extends AuthState {
  login: (token: string, userType: 'parent' | 'employee', userData: any) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({
    token: null,
    userType: null,
    userData: null
  });

  const login = (token: string, userType: 'parent' | 'employee', userData: any) => {
    setAuth({ token, userType, userData });
  };

  const logout = () => {
    setAuth({ token: null, userType: null, userData: null });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};