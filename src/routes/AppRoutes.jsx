import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';
import AuthLayout from '../layouts/AuthLayout';
import { Loader } from '../components/ui/Loader';
import { ROLES } from '../constants/roles';

// Lazy loading all pages for optimal code splitting
const Login = lazy(() => import('../pages/auth/Login'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const OtpVerification = lazy(() => import('../pages/auth/OtpVerification'));
const ResetPassword = lazy(() => import('../pages/auth/ResetPassword'));
const UserProfile = lazy(() => import('../pages/profile/UserProfile'));
const Forbidden = lazy(() => import('../pages/errors/Forbidden'));
const NotFound = lazy(() => import('../pages/errors/NotFound'));
const Dashboard = lazy(() => import('../pages/dashboard/Dashboard'));
const StudentList = lazy(() => import('../pages/students/StudentList'));
const StudentDetails = lazy(() => import('../pages/students/StudentDetails'));
const TeacherList = lazy(() => import('../pages/teachers/TeacherList'));
const TeacherDetails = lazy(() => import('../pages/teachers/TeacherDetails'));
const GenericModulePage = lazy(() => import('../pages/GenericModulePage'));
const ModulePlaceholder = lazy(() => import('../pages/ModulePlaceholder'));

// Suspend Fallback Loader
const PageLoader = () => (
  <div className="h-[50vh] w-full flex items-center justify-center">
    <Loader size="md" />
  </div>
);

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp-verify" element={<OtpVerification />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          {/* Fallback to Login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Route>

        {/* Protected ERP Modules Routes */}
        <Route element={<DashboardLayout />}>
          {/* General Dashboard Landing */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />

          {/* User Account Settings */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            } 
          />

          {/* Admissions */}
          <Route 
            path="/admissions" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.VICE_PRINCIPAL, ROLES.RECEPTIONIST]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Students */}
          <Route 
            path="/students" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.VICE_PRINCIPAL, ROLES.TEACHER, ROLES.PARENT]}>
                <StudentList />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/students/details/:id" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.VICE_PRINCIPAL, ROLES.TEACHER, ROLES.PARENT]}>
                <StudentDetails />
              </ProtectedRoute>
            } 
          />

          {/* Teachers */}
          <Route 
            path="/teachers" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.VICE_PRINCIPAL, ROLES.HR]}>
                <TeacherList />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teachers/details/:id" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.VICE_PRINCIPAL, ROLES.HR]}>
                <TeacherDetails />
              </ProtectedRoute>
            } 
          />

          {/* Attendance */}
          <Route 
            path="/attendance" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.TEACHER, ROLES.STUDENT, ROLES.PARENT]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Timetable */}
          <Route 
            path="/timetable" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.TEACHER, ROLES.STUDENT, ROLES.PARENT]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Homework */}
          <Route 
            path="/homework" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.TEACHER, ROLES.STUDENT, ROLES.PARENT]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Fees */}
          <Route 
            path="/fees" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.ACCOUNTANT, ROLES.PARENT]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Library */}
          <Route 
            path="/library" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.LIBRARIAN, ROLES.TEACHER, ROLES.STUDENT]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Transport */}
          <Route 
            path="/transport" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.TRANSPORT_MANAGER, ROLES.STUDENT, ROLES.PARENT]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Hostel */}
          <Route 
            path="/hostel" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.HOSTEL_MANAGER, ROLES.STUDENT]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Inventory */}
          <Route 
            path="/inventory" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.ACCOUNTANT, ROLES.STAFF]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* HR */}
          <Route 
            path="/hr" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.HR]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Accounts */}
          <Route 
            path="/accounts" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.ACCOUNTANT]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Notice Board */}
          <Route 
            path="/notices" 
            element={
              <ProtectedRoute>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* System Settings */}
          <Route 
            path="/settings" 
            element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                <GenericModulePage />
              </ProtectedRoute>
            } 
          />

          {/* Error pages */}
          <Route path="/forbidden" element={<Forbidden />} />
          <Route path="/404" element={<NotFound />} />
        </Route>

        {/* Catch-all Not Found Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
