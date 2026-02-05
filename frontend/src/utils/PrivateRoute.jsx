import React from 'react'
import { Navigate } from 'react-router';

const privateRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem("user_token");
  return isAuthenticated ? children : <Navigate to="/login"></Navigate>

}

export default privateRoute