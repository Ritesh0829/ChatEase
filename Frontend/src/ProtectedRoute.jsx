import React, { useContext } from 'react';
import { AuthContext } from './AuthProvider';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please sign in to access this page.</div>;
  return children;
}
