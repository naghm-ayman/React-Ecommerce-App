import React from 'react'
import { useAuth } from '../Store/authStore';
import { Navigate, useLocation } from 'react-router';

export default function ProtectedRoutes({ children }) {
  const isAuth = useAuth((state) => state.isAuth);
  const location = useLocation();

  if (!isAuth) return <Navigate to="/login" state={{ from: location }}
    replace />;

  return (
    <div>{children}</div>
  )
}
