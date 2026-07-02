import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { IoMailOutline, IoArrowBackOutline } from 'react-icons/io5';
import toast from 'react-hot-toast';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address')
});

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(forgotPasswordSchema)
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Simulate API OTP Request
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('OTP sent to your email!', { duration: 3000 });
      // Pass email via navigation state to OTP page
      navigate('/otp-verify', { state: { email: data.email } });
    } catch (err) {
      toast.error('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-fadeIn">
      {/* Title */}
      <div className="text-center md:text-left flex flex-col gap-1.5">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-heading">
          Forgot password?
        </h2>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
          No worries. Enter your email below to receive a 6-digit OTP code.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="e.g. yourname@school.com"
          leftIcon={<IoMailOutline size={18} />}
          error={errors.email?.message}
          {...register('email')}
        />

        <Button
          type="submit"
          variant="primary"
          className="w-full py-3 mt-2"
          isLoading={loading}
        >
          Send OTP Code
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
