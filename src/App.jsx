import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import DriverAuth from "./pages/DriverAuth.jsx";
import DriverDashboard from "./pages/DriverDashboard.jsx";
import CustomerAuth from "./pages/CustomerAuth.jsx";
import CustomerBook from "./pages/CustomerBook.jsx";
import CustomerNearby from "./pages/CustomerNearby.jsx";
import CustomerConfirm from "./pages/CustomerConfirm.jsx";
import CustomerPay from "./pages/CustomerPay.jsx";
import NavBar from "./components/NavBar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <div className="min-h-full bg-gray-50">
      <NavBar />
      <main className="mx-auto max-w-3xl p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Driver */}
          {/* <Route path="/driver/auth" element={<DriverAuth />} /> */}
          <Route path="/driver/dashboard" element={<DriverDashboard />} />
          {/* Customer */}
          <Route path="/customer/auth" element={<CustomerAuth />} />
          <Route
            path="/customer/book"
            element={
              <ProtectedRoute role="customer">
                <CustomerBook />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/nearby"
            element={
              <ProtectedRoute role="customer">
                <CustomerNearby />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/confirm"
            element={
              <ProtectedRoute role="customer">
                <CustomerConfirm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/pay"
            element={
              <ProtectedRoute role="customer">
                <CustomerPay />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
