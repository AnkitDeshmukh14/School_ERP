import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { IoLockClosedOutline, IoArrowBackOutline } from 'react-icons/io5';
import toast from 'react-hot-toast';

const resetPasswordSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  confirmPassword: z.string().min(1, 'Please confirm your password')
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
});

export default function ResetPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(resetPasswordSchema)
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Simulate API Password Reset
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Password reset successfully! Please log in.', { duration: 4000 });
      navigate('/login');
    } catch (err) {
      toast.error('Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-fadeIn">
      {/* Title */}
      <div className="text-center md:text-left flex flex-col gap-1.5">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-heading">
          Set new password
        </h2>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
          Enter a strong, secure new password for your school portal account.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {/* Password */}
        <Input
          label="New Password"
          type="password"
          placeholder="••••••••"
          leftIcon={<IoLockClosedOutline size={18} />}
          error={errors.password?.message}
          {...register('password')}
        />

        {/* Confirm Password */}
        <Input
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          leftIcon={<IoLockClosedOutline size={18} />}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-full py-3 mt-2"
          isLoading={loading}
        >
          Reset Password
        </Button>

        <Link
          to="/login"
          className="flex items-center justify-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 mt-2 hover:underline"
        >
          <IoArrowBackOutline size={14} /> Back to Sign In
        </Link>
      </form>
    </div>
  );
}
