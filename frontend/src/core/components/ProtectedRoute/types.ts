import { ReactNode } from 'react';

/**
 * @types ProtectedRouteTypes
 * @summary Type definitions for ProtectedRoute component
 * @domain core
 * @category navigation
 */

export interface ProtectedRouteProps {
  children: ReactNode;
  requiredPermissions?: string[];
}
