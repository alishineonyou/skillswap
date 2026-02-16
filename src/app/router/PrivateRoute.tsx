//import { Navigate, useLocation } from 'react-router-dom';
//import { AuthService } from '@/features/auth';

interface PrivateRouteProps {
  children: React.ReactNode;
}

export const PrivateRoute = ({ children }: PrivateRouteProps) => {
  /*
   const location = useLocation();
   const isAuthenticated = AuthService.isAuthenticated();

  if (!isAuthenticated) {
    // Запоминаем, куда хотел попасть пользователь
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  */
  return <>{children}</>;
};