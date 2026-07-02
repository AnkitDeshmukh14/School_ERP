import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../../contexts/AuthContext';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { IoPersonOutline, IoLockClosedOutline, IoCallOutline, IoMailOutline, IoCameraOutline } from 'react-icons/io5';
import toast from 'react-hot-toast';
import { cn } from '../../utils/cn';

// Profile details validation
const profileSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits')
});

// Password validation
const passwordSchema = z.object({
  oldPassword: z.string().min(6, 'Password must be at least 6 characters'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Confirm your new password')
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
});

export default function UserProfile() {
  const { user, updateProfile, changePassword } = useAuth();
  const [activeTab, setActiveTab] = useState('general'); // general | security
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  // Profile Form
  const { register: registerProfile, handleSubmit: handleSubmitProfile, formState: { errors: profileErrors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: '9876543210' // Mock default
    }
  });

  // Password Form
  const { register: registerPassword, handleSubmit: handleSubmitPassword, reset: resetPasswordForm, formState: { errors: passwordErrors } } = useForm({
    resolver: zodResolver(passwordSchema)
  });

  const onUpdateProfile = async (data) => {
    setUpdatingProfile(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      updateProfile({ name: data.name, email: data.email });
      toast.success('Profile details updated successfully!');
    } catch (err) {
      toast.error('Failed to update profile.');
    } finally {
      setUpdatingProfile(false);
    }
  };

  const onUpdatePassword = async (data) => {
    setUpdatingPassword(true);
    try {
      await changePassword(data.oldPassword, data.newPassword);
      toast.success('Password changed successfully!');
      resetPasswordForm();
    } catch (err) {
      toast.error('Failed to update password.');
    } finally {
      setUpdatingPassword(false);
    }
  };

  // Mock avatar upload
  const handleAvatarClick = () => {
    toast.success('Mock Avatar Upload triggered! (File select simulated)');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-heading">
          My Account
        </h1>
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
          Manage your profile details, contacts, and security settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-4 flex flex-col items-center p-6 glass-card rounded-2xl text-center h-fit">
          <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
            <img
              src={user?.avatar}
              alt={user?.name}
              className="h-28 w-28 rounded-2xl object-cover ring-4 ring-slate-100 dark:ring-slate-800 shadow-lg group-hover:opacity-85 transition-opacity"
            />
            <div className="absolute inset-0 bg-slate-900/40 rounded-2xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <IoCameraOutline size={22} />
            </div>
          </div>
          
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-4 font-heading">
            {user?.name}
          </h2>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 uppercase tracking-wider mt-1.5">
            {user?.role}
          </span>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 font-medium">
            Member since September 2024
          </p>

          <div className="w-full border-t border-slate-100 dark:border-slate-800/80 my-5" />

          {/* Quick details */}
          <div className="w-full space-y-3.5 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">
            <div className="flex justify-between">
              <span>Department:</span>
              <span className="text-slate-800 dark:text-slate-200">Academic Wing</span>
            </div>
            <div className="flex justify-between">
              <span>Employee ID:</span>
              <span className="text-slate-800 dark:text-slate-200">EMP-2024-0089</span>
            </div>
            <div className="flex justify-between">
              <span>Office Room:</span>
              <span className="text-slate-800 dark:text-slate-200">Block B, Room 302</span>
            </div>
          </div>
        </div>

        {/* Right Column: Profile forms / tabs */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Tabs */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6">
            <button
              onClick={() => setActiveTab('general')}
              className={cn(
                "pb-3.5 text-sm font-bold tracking-wide transition-all border-b-2 cursor-pointer flex items-center gap-2",
                activeTab === 'general'
                  ? "border-brand-600 text-brand-600 dark:text-brand-400"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              )}
            >
              <IoPersonOutline size={16} />
              General Details
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={cn(
                "pb-3.5 text-sm font-bold tracking-wide transition-all border-b-2 cursor-pointer flex items-center gap-2",
                activeTab === 'security'
                  ? "border-brand-600 text-brand-600 dark:text-brand-400"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              )}
            >
              <IoLockClosedOutline size={16} />
              Security Settings
            </button>
          </div>

          {/* Tab content panel */}
          <div className="glass-card rounded-2xl p-6">
            {activeTab === 'general' ? (
              <form onSubmit={handleSubmitProfile(onUpdateProfile)} className="space-y-4">
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-2 font-heading">
                  General Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    type="text"
                    leftIcon={<IoPersonOutline size={18} />}
                    error={profileErrors.name?.message}
                    {...registerProfile('name')}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    leftIcon={<IoMailOutline size={18} />}
                    error={profileErrors.email?.message}
                    {...registerProfile('email')}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Phone Number"
                    type="text"
                    leftIcon={<IoCallOutline size={18} />}
                    error={profileErrors.phone?.message}
                    {...registerProfile('phone')}
                  />
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 tracking-wide uppercase">
                      Time Zone
                    </span>
                    <div className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30 text-sm text-slate-500 dark:text-slate-400">
                      GMT+5:30 (India Standard Time)
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    isLoading={updatingProfile}
                  >
                    Save Changes
                  </Button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSubmitPassword(onUpdatePassword)} className="space-y-4">
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-2 font-heading">
                  Change Password
                </h3>

                <Input
                  label="Current Password"
                  type="password"
                  placeholder="••••••••"
                  leftIcon={<IoLockClosedOutline size={18} />}
                  error={passwordErrors.oldPassword?.message}
                  {...registerPassword('oldPassword')}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="New Password"
                    type="password"
                    placeholder="••••••••"
                    leftIcon={<IoLockClosedOutline size={18} />}
                    error={passwordErrors.newPassword?.message}
                    {...registerPassword('newPassword')}
                  />
                  <Input
                    label="Confirm New Password"
                    type="password"
                    placeholder="••••••••"
                    leftIcon={<IoLockClosedOutline size={18} />}
                    error={passwordErrors.confirmPassword?.message}
                    {...registerPassword('confirmPassword')}
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    isLoading={updatingPassword}
                  >
                    Update Password
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
