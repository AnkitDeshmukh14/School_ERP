import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { IoPersonOutline, IoKeyOutline, IoMailOutline, IoCallOutline, IoCalendarOutline, IoCashOutline } from 'react-icons/io5';

// Validation Schema
const teacherValidationSchema = z.object({
  name: z.string().min(3, 'Full name must be at least 3 characters'),
  empId: z.string().min(2, 'Employee ID must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  dob: z.string().min(1, 'Date of birth is required'),
  department: z.string().min(1, 'Please select a department'),
  designation: z.string().min(1, 'Please select a designation'),
  status: z.string().min(1, 'Please select a status'),
  salary: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 500, {
    message: 'Salary must be a number and at least 500'
  })
});

const DEPT_OPTIONS = [
  { label: 'Mathematics', value: 'Mathematics' },
  { label: 'Sciences', value: 'Sciences' },
  { label: 'Languages', value: 'Languages' },
  { label: 'Humanities', value: 'Humanities' },
  { label: 'Arts & Sports', value: 'Arts & Sports' }
];

const DESIGNATION_OPTIONS = [
  { label: 'Head of Department (HOD)', value: 'HOD' },
  { label: 'Senior Lecturer', value: 'Senior Lecturer' },
  { label: 'Lecturer', value: 'Lecturer' },
  { label: 'Assistant Teacher', value: 'Assistant Teacher' },
  { label: 'Principal & HOD', value: 'Principal & HOD' }
];

const STATUS_OPTIONS = [
  { label: 'Active', value: 'Active' },
  { label: 'On Leave', value: 'On Leave' },
  { label: 'Suspended', value: 'Suspended' }
];

export function TeacherForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false
}) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(teacherValidationSchema),
    defaultValues: {
      name: '',
      empId: '',
      email: '',
      phone: '',
      dob: '',
      department: '',
      designation: '',
      status: 'Active',
      salary: ''
    }
  });

  // Pre-fill form if editing
  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || '',
        empId: initialData.empId || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        dob: initialData.dob || '',
        department: initialData.department || '',
        designation: initialData.designation || '',
        status: initialData.status || 'Active',
        salary: String(initialData.salary || '')
      });
    } else {
      reset({
        name: '',
        empId: '',
        email: '',
        phone: '',
        dob: '',
        department: '',
        designation: '',
        status: 'Active',
        salary: ''
      });
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
      {/* Name */}
      <Input
        label="Teacher Full Name"
        type="text"
        placeholder="e.g. Dr. Sarah Jenkins"
        leftIcon={<IoPersonOutline size={18} />}
        error={errors.name?.message}
        {...register('name')}
      />

      {/* Employee ID & Department */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Employee ID"
          type="text"
          placeholder="e.g. EMP-2024-0023"
          leftIcon={<IoKeyOutline size={18} />}
          error={errors.empId?.message}
          {...register('empId')}
        />
        <Select
          label="Department"
          placeholder="Select department..."
          options={DEPT_OPTIONS}
          error={errors.department?.message}
          {...register('department')}
        />
      </div>

      {/* Designation & Salary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Designation"
          placeholder="Select designation..."
          options={DESIGNATION_OPTIONS}
          error={errors.designation?.message}
          {...register('designation')}
        />
        <Input
          label="Monthly Salary (₹)"
          type="number"
          placeholder="e.g. 40000"
          leftIcon={<IoCashOutline size={18} />}
          error={errors.salary?.message}
          {...register('salary')}
        />
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="e.g. sarah.j@school.com"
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

      {/* DOB & Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Date of Birth"
          type="date"
          leftIcon={<IoCalendarOutline size={18} />}
          error={errors.dob?.message}
          {...register('dob')}
        />
        <Select
          label="Status"
          placeholder="Select status..."
          options={STATUS_OPTIONS}
          error={errors.status?.message}
          {...register('status')}
        />
      </div>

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
          {initialData ? 'Save Changes' : 'Register Teacher'}
        </Button>
      </div>
    </form>
  );
}
