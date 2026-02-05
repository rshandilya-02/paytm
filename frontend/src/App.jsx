import { Routes, Route } from "react-router";
import PrivateRoute from "./utils/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import SignIn from "./pages/SignIn";
import { ToastContainer } from "react-toastify";

import './App.css'
import SendMoney from "./pages/SendMoney";


function App() {

  return (
    <div className="h-[100vh] w-[100vw] bg-slate-400">
      <Routes>
        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>}></Route>
        <Route path="/login" element={<SignIn></SignIn>}></Route>
        <Route path="/register" element={<Register></Register>}></Route>
        <Route path="/sendMoney" element={<PrivateRoute><SendMoney></SendMoney></PrivateRoute>}></Route>
      </Routes>
    </div>
  )
}

export default App
