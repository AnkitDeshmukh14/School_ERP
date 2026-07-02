import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../../contexts/AuthContext';
import { ROLES, MOCK_USERS } from '../../constants/roles';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { IoMailOutline, IoLockClosedOutline, IoPersonOutline } from 'react-icons/io5';
import toast from 'react-hot-toast';

// Login & Signup Validation Schema
const authSchema = z.object({
  name: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.string().min(1, 'Please select your portal role')
});

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(authSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: ''
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (isSignUp) {
        // Simulate Signup
        await new Promise((resolve) => setTimeout(resolve, 1200));
        toast.success('Registration request submitted! Please sign in.', { duration: 4000 });
        setIsSignUp(false);
      } else {
        await login(data.email, data.password, data.role);
        toast.success('Successfully logged in!', { duration: 3000 });
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Helper to click-to-fill demo accounts
  const fillDemoAccount = (user) => {
    setValue('email', user.email);
    setValue('password', 'password123'); // dummy password
    setValue('role', user.role);
  };

  const roleOptions = Object.values(ROLES).map(r => ({ label: r, value: r }));

  return (
    <div className="flex flex-col gap-6 w-full animate-fadeIn">
      {/* Title */}
      <div className="text-center md:text-left flex flex-col gap-1.5">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-heading">
          {isSignUp ? 'Request Portal Access' : 'Welcome back'}
        </h2>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
          {isSignUp 
            ? 'Create a student or parent registration request below.'
            : 'Enter your details below to access your school portal.'}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {/* Role Selector */}
        <Select
          label="Portal Role"
          placeholder="Choose your role..."
          options={roleOptions}
          error={errors.role?.message}
          {...register('role')}
        />

        {/* Name Field (Signup Mode Only) */}
        {isSignUp && (
          <Input
            label="Full Name"
            type="text"
            placeholder="e.g. John Doe"
            leftIcon={<IoPersonOutline size={18} />}
            error={errors.name?.message}
            {...register('name')}
          />
        )}

        {/* Email */}
        <Input
          label="Email Address"
          type="email"
          placeholder="e.g. admin@school.com"
          leftIcon={<IoMailOutline size={18} />}
          error={errors.email?.message}
          {...register('email')}
        />

        {/* Password */}
        <div className="flex flex-col gap-1">
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            leftIcon={<IoLockClosedOutline size={18} />}
            error={errors.password?.message}
            {...register('password')}
          />
          {!isSignUp && (
            <div className="flex justify-end mt-1">
              <Link
                to="/forgot-password"
                className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-full py-3 mt-2"
          isLoading={loading}
        >
          {isSignUp ? 'Sign Up / Register' : 'Sign In'}
        </Button>
      </form>

      {/* Switch between Sign In / Sign Up */}
      <div className="text-center mt-1">
        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline cursor-pointer transition-all duration-200"
        >
          {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Request Access"}
        </button>
      </div>

      {/* Demo Account Switcher Card */}
      {!isSignUp && (
        <div className="rounded-2xl border border-slate-200/50 dark:border-slate-800/80 p-4 bg-slate-50/50 dark:bg-slate-900/30">
          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-2.5">
            Select Demo Account (Click to Autofill)
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {MOCK_USERS.map((user) => (
              <button
                key={user.id}
                type="button"
                onClick={() => fillDemoAccount(user)}
                className="flex flex-col items-center p-2 rounded-xl border border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-950/20 hover:bg-white dark:hover:bg-slate-950/60 transition-colors text-center cursor-pointer"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-6 w-6 rounded-lg object-cover mb-1 ring-1 ring-slate-200 dark:ring-slate-800"
                />
                <span className="text-[9px] font-bold text-slate-800 dark:text-slate-200 truncate w-full">
                  {user.name.split(' ')[1] || user.name}
                </span>
                <span className="text-[8px] font-semibold text-slate-400 dark:text-slate-500">
                  {user.role}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
