import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

const AdminRoute = ({ children }) => {
  const user = useSelector(state => state.auth.user)
  return user?.role === "admin"
    ? children
    : <Navigate to="/dashboard" />
}

export default AdminRoute
