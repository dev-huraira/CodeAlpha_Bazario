import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider } from './context/WishlistContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import MyOrdersPage from './pages/MyOrdersPage';
import OrderDetailPage from './pages/OrderDetailPage';
import NotFoundPage from './pages/NotFoundPage';

// New Navbar Pages
import HotOffersPage from './pages/HotOffersPage';
import GiftBoxesPage from './pages/GiftBoxesPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import FaqPage from './pages/FaqPage';
import ShippingPage from './pages/ShippingPage';
import RefundsPage from './pages/RefundsPage';
import ContactPage from './pages/ContactPage';
import HelpCenterPage from './pages/HelpCenterPage';
import MessagesPage from './pages/MessagesPage';

// New Footer Pages
import AboutPage from './pages/AboutPage';
import FindStorePage from './pages/FindStorePage';
import BlogsPage from './pages/BlogsPage';
import PartnershipPage from './pages/PartnershipPage';
import AffiliatePage from './pages/AffiliatePage';
import SupplierPortalPage from './pages/SupplierPortalPage';
import BrandRegistryPage from './pages/BrandRegistryPage';
import SettingsPage from './pages/SettingsPage';
import DeveloperPage from './pages/DeveloperPage';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AddProduct from './pages/admin/AddProduct';
import EditProduct from './pages/admin/EditProduct';
import AdminOrders from './pages/admin/AdminOrders';
import AdminOrderDetail from './pages/admin/AdminOrderDetail';

function App() {
  return (
    <CartProvider>
      <AuthProvider>
        <ToastProvider>
          <WishlistProvider>
            <BrowserRouter>
            <Routes>
              {/* Pages wrapped in Layout (Navbar + children + Footer) */}
              <Route
                path="/"
                element={
                  <Layout useContainer={false}>
                    <HomePage />
                  </Layout>
                }
              />
              <Route
                path="/products"
                element={
                  <Layout>
                    <ProductsPage />
                  </Layout>
                }
              />
              <Route
                path="/products/:id"
                element={
                  <Layout>
                    <ProductDetailPage />
                  </Layout>
                }
              />
              <Route
                path="/cart"
                element={
                  <Layout>
                    <CartPage />
                  </Layout>
                }
              />
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <CheckoutPage />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/order-success/:orderNumber"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <OrderSuccessPage />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-orders"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <MyOrdersPage />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-orders/:id"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <OrderDetailPage />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              {/* New Navbar Pages */}
              <Route
                path="/hot-offers"
                element={
                  <Layout>
                    <HotOffersPage />
                  </Layout>
                }
              />
              <Route
                path="/gift-boxes"
                element={
                  <Layout>
                    <GiftBoxesPage />
                  </Layout>
                }
              />
              <Route
                path="/projects"
                element={
                  <Layout>
                    <ProjectsPage />
                  </Layout>
                }
              />
              <Route
                path="/services"
                element={
                  <Layout>
                    <ServicesPage />
                  </Layout>
                }
              />
              <Route
                path="/faq"
                element={
                  <Layout>
                    <FaqPage />
                  </Layout>
                }
              />
              <Route
                path="/shipping"
                element={
                  <Layout>
                    <ShippingPage />
                  </Layout>
                }
              />
              <Route
                path="/refunds"
                element={
                  <Layout>
                    <RefundsPage />
                  </Layout>
                }
              />
              <Route
                path="/contact"
                element={
                  <Layout>
                    <ContactPage />
                  </Layout>
                }
              />
              <Route
                path="/help-center"
                element={
                  <Layout>
                    <HelpCenterPage />
                  </Layout>
                }
              />
              <Route
                path="/messages"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <MessagesPage />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              {/* New Footer Pages */}
              <Route
                path="/about"
                element={
                  <Layout>
                    <AboutPage />
                  </Layout>
                }
              />
              <Route
                path="/find-store"
                element={
                  <Layout>
                    <FindStorePage />
                  </Layout>
                }
              />
              <Route
                path="/blogs"
                element={
                  <Layout>
                    <BlogsPage />
                  </Layout>
                }
              />
              <Route
                path="/partnership"
                element={
                  <Layout>
                    <PartnershipPage />
                  </Layout>
                }
              />
              <Route
                path="/affiliate"
                element={
                  <Layout>
                    <AffiliatePage />
                  </Layout>
                }
              />
              <Route
                path="/supplier-portal"
                element={
                  <Layout>
                    <SupplierPortalPage />
                  </Layout>
                }
              />
              <Route
                path="/brand-registry"
                element={
                  <Layout>
                    <BrandRegistryPage />
                  </Layout>
                }
              />
              <Route
                path="/settings"
                element={
                  <Layout>
                    <SettingsPage />
                  </Layout>
                }
              />
              <Route
                path="/developer"
                element={
                  <Layout>
                    <DeveloperPage />
                  </Layout>
                }
              />

              {/* Pages with Navbar only (no Footer) */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Protected Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="products/add" element={<AddProduct />} />
                <Route path="products/edit/:id" element={<EditProduct />} />
                <Route
                  path="users"
                  element={
                    <div className="bg-white p-6 rounded-lg shadow-card border border-borderCustom">
                      <h2 className="text-subtitle font-bold text-textPrimary mb-2">Users Management</h2>
                      <p className="text-textSecondary text-body-sm">
                        User account administration, registration settings, and group policies will appear here. (Placeholder)
                      </p>
                    </div>
                  }
                />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="orders/:id" element={<AdminOrderDetail />} />
              </Route>

              {/* 404 Route */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
          </WishlistProvider>
        </ToastProvider>
      </AuthProvider>
    </CartProvider>
  );
}

export default App;
