import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext';
import { Toaster } from './components/ui/sonner';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Homepage } from './components/pages/Homepage';
import { AboutUs } from './components/pages/AboutUs';
import { TourPackages } from './components/pages/TourPackages';
import { PackageDetail } from './components/pages/PackageDetail';
import { Destinations } from './components/pages/Destinations';
import { DestinationDetail } from './components/pages/DestinationDetail';
import { VisaInfo } from './components/pages/VisaInfo';
import { Blog } from './components/pages/Blog';
import { BlogPost } from './components/pages/BlogPost';
import { Gallery } from './components/pages/Gallery';
import { Testimonials } from './components/pages/Testimonials';
import { Contact } from './components/pages/Contact';
import { Booking } from './components/pages/Booking';
import { NotFound } from './components/pages/NotFound';
import { Login } from './components/pages/Login';
import { AdminLayout } from './components/admin/AdminLayout';
import { Dashboard } from './components/admin/Dashboard';
import { ManagePackages } from './components/admin/ManagePackages';
import { ManageDestinations } from './components/admin/ManageDestinations';
import ManageBookings from './components/admin/ManageBookings';

import { ManageBlog } from './components/admin/ManageBlog';
import { ManageInquiries } from './components/admin/ManageInquiries';
import { ManageUsers } from './components/admin/ManageUsers';
import { AdminSettings } from './components/admin/AdminSettings';

export default function App() {
  return (
    <AuthProvider>
      <Toaster richColors position="top-right" />
      <Router>
        <Routes>
          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute requireAdmin={false}>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="packages" element={<ManagePackages />} />
            <Route path="destinations" element={<ManageDestinations />} />
            <Route path="bookings" element={<ManageBookings />} />
            <Route path="blog" element={<ManageBlog />} />
            <Route path="inquiries" element={<ManageInquiries />} />
            <Route path="users" element={<ProtectedRoute><ManageUsers /></ProtectedRoute>} />
            <Route path="settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
          </Route>

          {/* Public Routes */}
          <Route path="/*" element={
            <div className="min-h-screen flex flex-col">
              <Navigation />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Homepage />} />
                  <Route path="/about" element={<AboutUs />} />
                  <Route path="/packages" element={<TourPackages />} />
                  <Route path="/packages/:id" element={<PackageDetail />} />
                  <Route path="/destinations" element={<Destinations />} />
                  <Route path="/destinations/:id" element={<DestinationDetail />} />
                  <Route path="/visa-info" element={<VisaInfo />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:id" element={<BlogPost />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/testimonials" element={<Testimonials />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/booking" element={<Booking />} />
                  {/* Catch-all route for any unmatched paths */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}