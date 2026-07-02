import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { IoSchool } from 'react-icons/io5';
import schoolBanner from '../assets/school_banner.png';

export default function AuthLayout() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-brand-600 rounded-full animate-spin" />
      </div>
    );
  }

  // Redirect to dashboard if already logged in
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen w-screen relative flex items-center justify-center p-4 overflow-hidden gradient-bg transition-colors duration-300">
      {/* Decorative Blob 1 */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-brand-400/20 dark:bg-brand-900/10 blur-[120px] pointer-events-none animate-pulse-slow" />
      {/* Decorative Blob 2 */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-emerald-400/20 dark:bg-emerald-950/10 blur-[120px] pointer-events-none animate-pulse-slow" />

      {/* Main card panel */}
      <div className="relative w-full max-w-[1000px] grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden glass-card shadow-2xl">
        {/* Left branding panel (Desktop only) */}
        <div className="hidden md:flex md:col-span-5 flex-col justify-between p-10 gradient-card-primary text-white relative overflow-hidden">
          {/* Background School Banner Image */}
          <img 
            src={schoolBanner} 
            alt="School Campus" 
            className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-overlay pointer-events-none"
          />
          {/* Subtle design overlays */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl translate-x-12 -translate-y-12" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-20 translate-y-20" />

          {/* School logo */}
          <div className="flex items-center gap-3 relative z-10">
            <div className="h-10 w-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white">
              <IoSchool size={22} />
            </div>
            <span className="font-extrabold text-lg tracking-wider font-heading">
              EDU-LINK
            </span>
          </div>

          {/* Slogan */}
          <div className="my-auto space-y-4 relative z-10">
            <h1 className="text-3xl font-extrabold font-heading leading-tight tracking-tight">
              Enterprise-Grade School Management
            </h1>
            <p className="text-sm text-brand-100/90 leading-relaxed font-medium">
              Seamlessly unify administration, teachers, students, parents, and finance under one secure cloud-based portal.
            </p>
          </div>

          {/* Footer branding */}
          <div className="text-xs text-brand-200/70 relative z-10">
            © 2026 EduLink ERP Inc. All rights reserved.
          </div>
        </div>

        {/* Right form panel */}
        <div className="col-span-1 md:col-span-7 flex flex-col justify-center px-6 py-12 sm:px-12 md:px-16 bg-white/85 dark:bg-slate-900/50 backdrop-blur-md">
          {/* Mobile branding header */}
          <div className="flex md:hidden items-center gap-2.5 justify-center mb-8">
            <div className="h-9 w-9 gradient-card-primary rounded-lg flex items-center justify-center text-white">
              <IoSchool size={18} />
            </div>
            <span className="font-extrabold text-base text-slate-800 dark:text-slate-100 tracking-wider font-heading">
              EDU-LINK
            </span>
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
}
