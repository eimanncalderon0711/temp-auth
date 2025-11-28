
import { AuthProvider } from "@/contexts/AuthContext";
import Homepage from "@/features/HomePage";
import Login from "@/features/Login";
import ProtectedRoute from "@/features/ProtectedRoute";
import Register from "@/features/Register";
import { BrowserRouter, Route, Routes } from "react-router";

function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
              path="/home" 
              element={
                <ProtectedRoute>
                  <Homepage />
                </ProtectedRoute>
              } 
            />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App;
