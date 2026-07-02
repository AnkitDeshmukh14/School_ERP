import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { IoArrowBackOutline } from 'react-icons/io5';
import toast from 'react-hot-toast';

export default function OtpVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || 'your email';
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef([]);

  // Resend Timer Countdown
  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // Handle number input
  const handleChange = (index, value) => {
    if (isNaN(value)) return; // Allow numbers only
    
    const newOtp = [...otp];
    // Keep only the last character
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Handle backspace delete
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // Handle paste operation
  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').trim();
    if (pasteData.length === 6 && !isNaN(pasteData)) {
      const pasteArray = pasteData.split('');
      setOtp(pasteArray);
      inputRefs.current[5].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) {
      toast.error('Please enter the full 6-digit OTP code.');
      return;
    }

    setLoading(true);
    try {
      // Simulate API OTP Verification
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('OTP verified successfully!');
      // Navigate to Reset Password page
      navigate('/reset-password', { state: { email } });
    } catch (err) {
      toast.error('Verification failed. Invalid OTP code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setTimer(60);
    toast.success('A new OTP has been sent to your email.');
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-fadeIn">
      {/* Title */}
      <div className="text-center md:text-left flex flex-col gap-1.5">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-heading">
          Verify OTP code
        </h2>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 leading-normal">
          We have sent a security code to <span className="text-slate-800 dark:text-slate-200 font-extrabold">{email}</span>.
        </p>
      </div>

      {/* OTP Inputs Grid */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex justify-between gap-2.5" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-lg font-bold bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-slate-800 dark:text-slate-100"
            />
          ))}
        </div>

        {/* Resend Option */}
        <div className="flex justify-center md:justify-start text-xs font-bold">
          {timer > 0 ? (
            <span className="text-slate-500 dark:text-slate-400">Resend code in <strong className="text-brand-600 dark:text-brand-400 font-extrabold">{timer}s</strong></span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="text-brand-600 dark:text-brand-400 font-bold hover:underline cursor-pointer"
            >
              Resend OTP Code
            </button>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-full py-3 mt-1"
          isLoading={loading}
        >
          Verify & Continue
        </Button>

        <Link
          to="/forgot-password"
          className="flex items-center justify-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 mt-2 hover:underline"
        >
          <IoArrowBackOutline size={14} /> Back to Forgot Password
        </Link>
      </form>
    </div>
  );
}
