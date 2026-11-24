import { Route, Routes } from "react-router-dom";
import PublicLayout from "./components/layout/PublicLayout";
import AdminLayout from "./components/layout/AdminLayout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import BuilderPage from "./pages/BuilderPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import AccountPage from "./pages/AccountPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import AdminProductsPage from "./pages/AdminProductsPage";
import AdminCustomersPage from "./pages/AdminCustomersPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import { ROLES } from "./constants/roles";
import NotFoundPage from "./pages/NotFoundPage";
import TrackOrderPage from "./pages/TrackOrderPage";
import { NotificationProvider } from "./context/NotificationContext";
import SupportPage from "./pages/SupportPage";
import AdminMessagesPage from "./pages/AdminMessagesPage";
import ChatLauncher from "./features/chat/ChatLauncher";
function App() {
  return (
    <NotificationProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/parts" element={<CatalogPage />} />
          <Route path="/parts/:id" element={<ProductPage />} />
          <Route path="/builder" element={<BuilderPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route
            path="/order-confirmation/:id"
            element={<OrderConfirmationPage />}
          />
          <Route path="*" element={<NotFoundPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/track-order/:id" element={<TrackOrderPage />} />
            <Route path="/contact" element={<SupportPage />} />
            <Route path="/support" element={<SupportPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRole={ROLES.ADMIN} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/orders" element={<AdminOrdersPage />} />
            <Route path="/admin/messages" element={<AdminMessagesPage />} />
            <Route path="/admin/products" element={<AdminProductsPage />} />
            <Route path="/admin/customers" element={<AdminCustomersPage />} />
          </Route>
        </Route>

        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
      <ChatLauncher />
    </NotificationProvider>
  );
}

export default App;
