import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { IoPersonOutline, IoKeyOutline, IoMailOutline, IoCallOutline, IoCalendarOutline } from 'react-icons/io5';

// Validation Schema
const studentValidationSchema = z.object({
  name: z.string().min(3, 'Full name must be at least 3 characters'),
  rollNo: z.string().min(2, 'Roll number must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  dob: z.string().min(1, 'Date of birth is required'),
  grade: z.string().min(1, 'Please select grade & section'),
  parentName: z.string().min(3, 'Parent name must be at least 3 characters'),
  status: z.string().min(1, 'Please select a status')
});

const GRADE_OPTIONS = [
  { label: 'Grade 9-A', value: 'Grade 9-A' },
  { label: 'Grade 9-B', value: 'Grade 9-B' },
  { label: 'Grade 9-C', value: 'Grade 9-C' },
  { label: 'Grade 10-A', value: 'Grade 10-A' },
  { label: 'Grade 10-B', value: 'Grade 10-B' },
  { label: 'Grade 11-A', value: 'Grade 11-A' },
  { label: 'Grade 11-B', value: 'Grade 11-B' },
  { label: 'Grade 12-A', value: 'Grade 12-A' }
];

const STATUS_OPTIONS = [
  { label: 'Active', value: 'Active' },
  { label: 'Suspended', value: 'Suspended' },
  { label: 'Graduated', value: 'Graduated' }
];

export function StudentForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false
}) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(studentValidationSchema),
    defaultValues: {
      name: '',
      rollNo: '',
      email: '',
      phone: '',
      dob: '',
      grade: '',
      parentName: '',
      status: 'Active'
    }
  });

  // Pre-fill form if editing
  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || '',
        rollNo: initialData.rollNo || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        dob: initialData.dob || '',
        grade: initialData.grade || '',
        parentName: initialData.parentName || '',
        status: initialData.status || 'Active'
      });
    } else {
      reset({
        name: '',
        rollNo: '',
        email: '',
        phone: '',
        dob: '',
        grade: '',
        parentName: '',
        status: 'Active'
      });
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
      {/* Name */}
      <Input
        label="Student Full Name"
        type="text"
        placeholder="e.g. John Doe"
        leftIcon={<IoPersonOutline size={18} />}
        error={errors.name?.message}
        {...register('name')}
      />

      {/* Roll & Grade */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Roll Number / Admission ID"
          type="text"
          placeholder="e.g. 10A05"
          leftIcon={<IoKeyOutline size={18} />}
          error={errors.rollNo?.message}
          {...register('rollNo')}
        />
        <Select
          label="Grade & Section"
          placeholder="Select grade..."
          options={GRADE_OPTIONS}
          error={errors.grade?.message}
          {...register('grade')}
        />
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="e.g. john.doe@school.com"
          leftIcon={<IoMailOutline size={18} />}
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Phone Number"
          type="text"
          placeholder="e.g. 9876543210"
          leftIcon={<IoCallOutline size={18} />}
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      {/* DOB & Parent Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Date of Birth"
          type="date"
          leftIcon={<IoCalendarOutline size={18} />}
          error={errors.dob?.message}
          {...register('dob')}
        />
        <Input
          label="Parent / Guardian Name"
          type="text"
          placeholder="e.g. Michael Doe"
          leftIcon={<IoPersonOutline size={18} />}
          error={errors.parentName?.message}
          {...register('parentName')}
        />
      </div>

      {/* Status */}
      <Select
        label="Status"
        placeholder="Select status..."
        options={STATUS_OPTIONS}
        error={errors.status?.message}
        {...register('status')}
      />

      {/* Action buttons */}
      <div className="flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-800 mt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={isLoading}
        >
          {initialData ? 'Save Changes' : 'Register Student'}
        </Button>
      </div>
    </form>
  );
}
