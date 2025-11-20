import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center">
          {/* Spinner */}
          <div
            className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
          ></div>

          <p className="mt-4 text-sm text-gray-600 font-medium tracking-wide">
            Authenticating, please wait...
          </p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}
