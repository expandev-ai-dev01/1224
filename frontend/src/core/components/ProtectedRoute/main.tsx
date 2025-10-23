import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/core/contexts/auth';
import { LoadingSpinner } from '@/core/components/LoadingSpinner';
import type { ProtectedRouteProps } from './types';

/**
 * @component ProtectedRoute
 * @summary Wrapper component that protects routes requiring authentication.
 * Redirects to login if user is not authenticated.
 * @domain core
 * @type utility-component
 * @category navigation
 */
export const ProtectedRoute = ({ children, requiredPermissions = [] }: ProtectedRouteProps) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (requiredPermissions.length > 0) {
    const hasPermission = requiredPermissions.every((permission) =>
      user?.permissions?.includes(permission)
    );

    if (!hasPermission) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
};
