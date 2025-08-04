/* eslint-disable react/prop-types */
// import { useEffect } from "react";
// import { useNavigate } from "react-router";

// export default function PrivateRoute({ children }) {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (!token) {
//       navigate(`/sign-in`);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [token]);

//   if (!token) return null;

//   return children;
// }

// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/sign-in" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
