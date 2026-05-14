import React from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/Notfound";



function App() {

  function Logout() {
    localStorage.clear();
    return <Navigate to="/login" />
  }

  function RegisterAndLogout() {
    localStorage.clear();
    return <Register />
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route 
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route 
            path="/login"
            element={<Login />}
          />

          <Route 
            path="/register"
            element={<Register />}
          />

          <Route 
            path="*"
            element={<NotFound />}
          />
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
