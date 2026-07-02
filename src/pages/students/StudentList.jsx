import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentService } from '../../services/studentData';
import { StatCard } from '../../components/dashboard/StatCard';
import { DataTable } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Drawer } from '../../components/ui/Drawer';
import { Modal } from '../../components/ui/Modal';
import { StudentForm } from './StudentForm';
import { 
  IoPeopleOutline, IoPersonAddOutline, IoWarningOutline, 
  IoSchoolOutline, IoCloudUploadOutline, IoCloudDownloadOutline, 
  IoPrintOutline, IoEyeOutline, IoCreateOutline, IoTrashOutline 
} from 'react-icons/io5';
import toast from 'react-hot-toast';

export default function StudentList() {
  const navigate = useNavigate();
  
  // Data State
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Form Drawer State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null); // null means "Add", object means "Edit"
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);

  // Delete Modal State
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  // Load records
  const loadStudents = () => {
    setIsLoading(true);
    try {
      const data = studentService.getAll();
      setStudents(data);
    } catch (err) {
      toast.error('Failed to load student profiles.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // Add / Edit submission
  const handleFormSubmit = async (formData) => {
    setIsSubmitLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API lag
      if (selectedStudent) {
        // Edit record
        studentService.update(selectedStudent.id, formData);
        toast.success('Student record updated successfully!');
      } else {
        // Add record
        studentService.create(formData);
        toast.success('Student registered successfully!');
      }
      setIsFormOpen(false);
      loadStudents();
    } catch (err) {
      toast.error('Failed to submit form.');
    } finally {
      setIsSubmitLoading(false);
    }
  };

  // Delete submission
  const handleDeleteConfirm = async () => {
    if (!studentToDelete) return;
    setIsDeleteLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 600)); // Simulate API
      studentService.delete(studentToDelete.id);
      toast.success(`Removed student profile: ${studentToDelete.name}`);
      setIsDeleteOpen(false);
      setStudentToDelete(null);
      loadStudents();
    } catch (err) {
      toast.error('Failed to delete student.');
    } finally {
      setIsDeleteLoading(false);
    }
  };

  // Bulk actions delete
  const handleBulkDelete = (ids) => {
    if (window.confirm(`Are you sure you want to delete ${ids.length} selected students?`)) {
      studentService.deleteBulk(ids);
      toast.success(`Successfully deleted ${ids.length} students.`);
      loadStudents();
    }
  };

  // Mock Export actions
  const handleExport = () => {
    toast.success('Mock Export: Students CSV list downloaded successfully.');
  };

  const handleImport = () => {
    toast.success('Mock Import: File selector triggered.');
  };

  const handlePrint = () => {
    toast.success('Mock Print: System Print preview window opened.');
  };

  // Table Column Definitions
  const columns = [
    {
      key: 'avatar',
      label: 'Photo',
      render: (val, row) => (
        <img
          src={val}
          alt={row.name}
          className="h-9 w-9 rounded-xl object-cover ring-2 ring-slate-100 dark:ring-slate-800"
        />
      )
    },
    {
      key: 'name',
      label: 'Student Name',
      sortable: true,
      render: (val, row) => (
        <button
          onClick={() => navigate(`/students/details/${row.id}`)}
          className="text-left font-bold text-slate-800 dark:text-slate-100 hover:text-brand-600 dark:hover:text-brand-400 cursor-pointer"
        >
          {val}
        </button>
      )
    },
    { key: 'rollNo', label: 'Roll ID', sortable: true },
    { key: 'grade', label: 'Grade & Sec', sortable: true },
    { key: 'parentName', label: 'Parent Name', sortable: true },
    { key: 'email', label: 'Email Address' },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (val) => {
        const styles = {
          Active: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/20',
          Suspended: 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100 dark:border-rose-950/20',
          Graduated: 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 border border-blue-100 dark:border-blue-950/20'
        };
        return (
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${styles[val] || 'bg-slate-50 text-slate-500'}`}>
            {val}
          </span>
        );
      }
    }
  ];

  // Actions for table rows
  const tableActions = [
    {
      label: 'View',
      icon: <IoEyeOutline size={16} />,
      onClick: (row) => navigate(`/students/details/${row.id}`)
    },
    {
      label: 'Edit',
      icon: <IoCreateOutline size={16} />,
      onClick: (row) => {
        setSelectedStudent(row);
        setIsFormOpen(true);
      }
    },
    {
      label: 'Delete',
      icon: <IoTrashOutline size={16} className="text-rose-500" />,
      onClick: (row) => {
        setStudentToDelete(row);
        setIsDeleteOpen(true);
      }
    }
  ];

  // Filter Configuration Options
  const filterOptions = [
    {
      label: 'Class',
      key: 'grade',
      options: [
        { label: 'Grade 9-A', value: 'Grade 9-A' },
        { label: 'Grade 9-B', value: 'Grade 9-B' },
        { label: 'Grade 9-C', value: 'Grade 9-C' },
        { label: 'Grade 10-A', value: 'Grade 10-A' },
        { label: 'Grade 10-B', value: 'Grade 10-B' },
        { label: 'Grade 11-A', value: 'Grade 11-A' },
        { label: 'Grade 12-A', value: 'Grade 12-A' }
      ]
    },
    {
      label: 'Status',
      key: 'status',
      options: [
        { label: 'Active', value: 'Active' },
        { label: 'Suspended', value: 'Suspended' },
        { label: 'Graduated', value: 'Graduated' }
      ]
    }
  ];

  // Quick statistics
  const activeCount = students.filter(s => s.status === 'Active').length;
  const suspendedCount = students.filter(s => s.status === 'Suspended').length;
  const graduatedCount = students.filter(s => s.status === 'Graduated').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-heading">
            Student Management
          </h1>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
            Browse registered student profiles, modify records, and register new enrollments.
          </p>
        </div>

        {/* Toolbar Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleImport}
            leftIcon={<IoCloudUploadOutline size={15} />}
          >
            Import
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            leftIcon={<IoCloudDownloadOutline size={15} />}
          >
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            leftIcon={<IoPrintOutline size={15} />}
          >
            Print
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setSelectedStudent(null);
              setIsFormOpen(true);
            }}
            leftIcon={<IoPersonAddOutline size={15} />}
          >
            Add Student
          </Button>
        </div>
      </div>

      {/* Module Overview Statistics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Students"
          value={students.length}
          icon={IoPeopleOutline}
        />
        <StatCard
          title="Active Students"
          value={activeCount}
          icon={IoSchoolOutline}
          variant="success"
        />
        <StatCard
          title="Suspended"
          value={suspendedCount}
          icon={IoWarningOutline}
          variant="warning"
        />
        <StatCard
          title="Graduated Students"
          value={graduatedCount}
          icon={IoSchoolOutline}
          variant="info"
        />
      </div>

      {/* Table Section */}
      <div className="glass-card rounded-2xl p-6">
        <DataTable
          columns={columns}
          data={students}
          isLoading={isLoading}
          searchKey="name"
          searchPlaceholder="Search student by name..."
          filterOptions={filterOptions}
          actions={tableActions}
          defaultSortKey="rollNo"
          bulkActions={[
            { label: 'Delete Selected', onClick: handleBulkDelete }
          ]}
        />
      </div>

      {/* Add / Edit Slider Drawer */}
      <Drawer
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedStudent ? `Edit Student: ${selectedStudent.name}` : 'Register New Student'}
        size="md"
      >
        <StudentForm
          initialData={selectedStudent}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsFormOpen(false)}
          isLoading={isSubmitLoading}
        />
      </Drawer>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        title="Confirm Deletion"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
            Are you sure you want to delete <strong className="text-slate-800 dark:text-slate-100 font-bold">{studentToDelete?.name}</strong>'s ERP profile? This action will permanently remove their records.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setIsDeleteOpen(false)}
              disabled={isDeleteLoading}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteConfirm}
              isLoading={isDeleteLoading}
            >
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
