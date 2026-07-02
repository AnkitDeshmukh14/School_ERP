import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { IoPersonOutline, IoSettingsOutline, IoLogOutOutline, IoLockClosedOutline } from 'react-icons/io5';
import { useAuth } from '../../contexts/AuthContext';
import { ROLES, MOCK_USERS } from '../../constants/roles';
import { cn } from '../../utils/cn';

export function UserMenu() {
  const { user, logout, login } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  // Helper to swap mock accounts in UI (extremely useful for reviews)
  const handleQuickSwitch = async (role) => {
    const target = MOCK_USERS.find(u => u.role === role);
    if (target) {
      await login(target.email, 'password', role);
      setIsOpen(false);
      navigate('/dashboard');
    }
  };

  if (!user) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left cursor-pointer"
      >
        <img
          src={user.avatar}
          alt={user.name}
          className="h-8.5 w-8.5 rounded-xl object-cover ring-2 ring-slate-100 dark:ring-slate-800"
        />
        <div className="hidden lg:flex flex-col">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[120px]">
            {user.name}
          </span>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">
            {user.role}
          </span>
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2.5 w-60 rounded-2xl glass-dropdown z-50 py-2 animate-scaleIn origin-top-right">
          {/* User Profile Header */}
          <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 flex flex-col">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
              {user.name}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
              {user.email}
            </span>
          </div>

          {/* Core Action Links */}
          <div className="p-1.5 border-b border-slate-100 dark:border-slate-800 space-y-0.5">
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/30 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <IoPersonOutline size={16} />
              My Profile
            </Link>
            <Link
              to="/profile#password"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/30 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <IoLockClosedOutline size={16} />
              Change Password
            </Link>
            {user.role === ROLES.ADMIN && (
              <Link
                to="/settings"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/30 hover:text-slate-800 dark:hover:text-slate-200"
              >
                <IoSettingsOutline size={16} />
                ERP Settings
              </Link>
            )}
          </div>

          {/* Quick Demo Switch Role */}
          <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1.5">
              Quick Role Switch (Demo)
            </span>
            <div className="grid grid-cols-2 gap-1">
              {[ROLES.ADMIN, ROLES.TEACHER, ROLES.STUDENT, ROLES.PARENT].map((role) => (
                <button
                  key={role}
                  onClick={() => handleQuickSwitch(role)}
                  className={cn(
                    "text-[10px] font-bold py-1 px-1.5 rounded-lg border text-center transition-colors truncate cursor-pointer",
                    user.role === role
                      ? "border-brand-600 bg-brand-50/50 text-brand-600 dark:bg-brand-950/20 dark:text-brand-400"
                      : "border-slate-100 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  )}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Logout */}
          <div className="p-1.5">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 cursor-pointer"
            >
              <IoLogOutOutline size={16} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
