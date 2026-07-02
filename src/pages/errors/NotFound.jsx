import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoAlertCircleOutline, IoArrowBackOutline } from 'react-icons/io5';
import { Button } from '../../components/ui/Button';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6 animate-fadeIn select-none">
      <div className="h-20 w-20 rounded-full bg-rose-50 dark:bg-rose-950/20 text-rose-500 flex items-center justify-center mb-6 animate-pulse">
        <IoAlertCircleOutline size={44} />
      </div>
      
      <h1 className="text-6xl font-extrabold font-heading text-slate-800 dark:text-slate-100 tracking-tight">
        404
      </h1>
      
      <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300 mt-3 font-heading">
        Page Not Found
      </h2>
      
      <p className="text-sm text-slate-400 dark:text-slate-500 max-w-sm mt-2 leading-relaxed">
        The page you are trying to access does not exist or has been moved to another path.
      </p>
      
      <Button
        onClick={() => navigate('/dashboard')}
        variant="primary"
        className="mt-8 py-2.5 px-5 text-sm"
        leftIcon={<IoArrowBackOutline size={16} />}
      >
        Go to Dashboard
      </Button>
    </div>
  );
}
