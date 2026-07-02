import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoShieldHalfOutline, IoArrowBackOutline } from 'react-icons/io5';
import { Button } from '../../components/ui/Button';

export default function Forbidden() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6 animate-fadeIn select-none">
      <div className="h-20 w-20 rounded-full bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center mb-6 animate-pulse">
        <IoShieldHalfOutline size={44} />
      </div>
      
      <h1 className="text-4xl font-extrabold font-heading text-slate-800 dark:text-slate-100 tracking-tight">
        403 - Forbidden
      </h1>
      
      <h2 className="text-lg font-bold text-slate-700 dark:text-slate-300 mt-3 font-heading">
        Access Denied
      </h2>
      
      <p className="text-sm text-slate-400 dark:text-slate-500 max-w-md mt-2 leading-relaxed">
        You do not have the required permissions to access this module. Please contact the administrator if you believe this is an error.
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
