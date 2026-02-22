import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '@/features/auth';
import type { AuthState, LoginCredentials } from '../types';

interface UseAuthReturn extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuth = (): UseAuthReturn => {
  const navigate = useNavigate();

  const [user, setUser] = useState<AuthState['user']>(null);
  const [isLoading, setIsLoading] = useState<AuthState['isLoading']>(false);
  const [error, setError] = useState<AuthState['error']>(null);

  useEffect(() => {
    const sessionUser = AuthService.getCurrentUser();
    setUser(sessionUser);
  }, []);

  const login = useCallback(async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const user = await AuthService.login(credentials); // ✅ без .user!
      
      if (user) {
        setUser(user);
        return true;
      } else {
        setError('Неверный email или пароль');
        return false;
      }
    } catch (unknownError) {
      if (unknownError instanceof Error) {
        setError(unknownError.message);
      } else {
        setError('Не удалось выполнить вход');
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    AuthService.logout();
    setUser(null);
    navigate('/');
  }, [navigate]);

  const isAuthenticated = useCallback((): boolean => AuthService.isAuthenticated(), []);

  return {
    user,
    isLoading,
    error,
    login,
    logout,
    isAuthenticated,
  };
};