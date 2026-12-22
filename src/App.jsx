import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Header from "./components/Layout/Header";
import LandingPage from "./Pages/LandingPage";
import Footer from "./components/Layout/Footer";
import About from "./Pages/About";
import Calculator from "./Pages/Calculator";
import Nutrition from "./Pages/Nutrition";
import Join from "./Pages/Join";
import Register from "./components/Auth/Register";
import Login from "./components/Auth/Login";
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import AdminDashboard from "./components/Admin/AdminDashboard";
import UserDashboard from "./components/User/UserDashboard";
function App() {
  return (
    <>
      <Toaster position="top-center" />

      <Header />

      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/about" element={<About />} />

        <Route path="/calculator" element={<Calculator />} />

        <Route path="/nutrition" element={<Nutrition />} />

        <Route path="/join" element={<Join />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/admin/dashboard" element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/user/dashboard" element={
          <ProtectedRoute role="user">
            <UserDashboard />
          </ProtectedRoute>
        } />
      </Routes>


      <Footer />

    </>
  );
}

export default App;
