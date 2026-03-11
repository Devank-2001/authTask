import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
  const userStr = localStorage.getItem('user')
  if (!userStr) return <Navigate to="/" replace />

  const user = JSON.parse(userStr)
  return user ? <Outlet /> : <Navigate to="/" replace />
}

export default ProtectedRoute