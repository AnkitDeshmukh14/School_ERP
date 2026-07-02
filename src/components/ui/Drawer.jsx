import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoCloseOutline } from 'react-icons/io5';
import { cn } from '../../utils/cn';

export function Drawer({
  isOpen,
  onClose,
  title,
  children,
  position = 'right', // left, right, top, bottom
  size = 'md', // sm, md, lg, xl
  className
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const slideVariants = {
    right: {
      initial: { x: '100%' },
      animate: { x: 0 },
      exit: { x: '100%' },
      layoutClass: 'right-0 top-0 bottom-0 h-full border-l'
    },
    left: {
      initial: { x: '-100%' },
      animate: { x: 0 },
      exit: { x: '-100%' },
      layoutClass: 'left-0 top-0 bottom-0 h-full border-r'
    },
    bottom: {
      initial: { y: '100%' },
      animate: { y: 0 },
      exit: { y: '100%' },
      layoutClass: 'bottom-0 left-0 right-0 w-full border-t'
    },
    top: {
      initial: { y: '-100%' },
      animate: { y: 0 },
      exit: { y: '-100%' },
      layoutClass: 'top-0 left-0 right-0 w-full border-b'
    }
  };

  const sizes = {
    sm: position === 'left' || position === 'right' ? 'w-full max-w-sm' : 'h-1/3',
    md: position === 'left' || position === 'right' ? 'w-full max-w-md' : 'h-1/2',
    lg: position === 'left' || position === 'right' ? 'w-full max-w-xl' : 'h-2/3',
    xl: position === 'left' || position === 'right' ? 'w-full max-w-3xl' : 'h-[80vh]'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={slideVariants[position].initial}
            animate={slideVariants[position].animate}
            exit={slideVariants[position].exit}
            transition={{ type: 'tween', ease: 'easeOut', duration: 0.3 }}
            className={cn(
              "absolute bg-white dark:bg-slate-900 shadow-2xl border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden",
              slideVariants[position].layoutClass,
              sizes[size],
              className
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              {title && (
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  {title}
                </h3>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <IoCloseOutline size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
