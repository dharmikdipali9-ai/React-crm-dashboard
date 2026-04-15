import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("crm_user"));

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;