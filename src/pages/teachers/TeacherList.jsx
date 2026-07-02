import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { teacherService } from '../../services/teacherData';
import { StatCard } from '../../components/dashboard/StatCard';
import { DataTable } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Drawer } from '../../components/ui/Drawer';
import { Modal } from '../../components/ui/Modal';
import { TeacherForm } from './TeacherForm';
import { 
  IoPeopleOutline, IoPersonAddOutline, IoWarningOutline, 
  IoSchoolOutline, IoCloudUploadOutline, IoCloudDownloadOutline, 
  IoPrintOutline, IoEyeOutline, IoCreateOutline, IoTrashOutline 
} from 'react-icons/io5';
import toast from 'react-hot-toast';

export default function TeacherList() {
  const navigate = useNavigate();
  
  // Data State
  const [teachers, setTeachers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Form Drawer State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null); // null: Add, object: Edit
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);

  // Delete Modal State
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [teacherToDelete, setTeacherToDelete] = useState(null);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  // Load records
  const loadTeachers = () => {
    setIsLoading(true);
    try {
      const data = teacherService.getAll();
      setTeachers(data);
    } catch (err) {
      toast.error('Failed to load teacher profiles.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTeachers();
  }, []);

  // Form submission
  const handleFormSubmit = async (formData) => {
    setIsSubmitLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API
      if (selectedTeacher) {
        // Edit record
        teacherService.update(selectedTeacher.id, formData);
        toast.success('Teacher profile updated successfully!');
      } else {
        // Add record
        teacherService.create(formData);
        toast.success('Teacher registered successfully!');
      }
      setIsFormOpen(false);
      loadTeachers();
    } catch (err) {
      toast.error('Failed to submit form.');
    } finally {
      setIsSubmitLoading(false);
    }
  };

  // Delete confirm
  const handleDeleteConfirm = async () => {
    if (!teacherToDelete) return;
    setIsDeleteLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 600)); // Simulate API
      teacherService.delete(teacherToDelete.id);
      toast.success(`Removed teacher profile: ${teacherToDelete.name}`);
      setIsDeleteOpen(false);
      setTeacherToDelete(null);
      loadTeachers();
    } catch (err) {
      toast.error('Failed to delete teacher.');
    } finally {
      setIsDeleteLoading(false);
    }
  };

  // Bulk actions delete
  const handleBulkDelete = (ids) => {
    if (window.confirm(`Are you sure you want to delete ${ids.length} selected teachers?`)) {
      teacherService.deleteBulk(ids);
      toast.success(`Successfully deleted ${ids.length} teachers.`);
      loadTeachers();
    }
  };

  // Mock Export actions
  const handleExport = () => {
    toast.success('Mock Export: Teachers list CSV downloaded successfully.');
  };

  const handleImport = () => {
    toast.success('Mock Import: Document uploader triggered.');
  };

  const handlePrint = () => {
    toast.success('Mock Print: System Print manager triggered.');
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
      label: 'Teacher Name',
      sortable: true,
      render: (val, row) => (
        <button
          onClick={() => navigate(`/teachers/details/${row.id}`)}
          className="text-left font-bold text-slate-800 dark:text-slate-100 hover:text-brand-600 dark:hover:text-brand-400 cursor-pointer"
        >
          {val}
        </button>
      )
    },
    { key: 'empId', label: 'Employee ID', sortable: true },
    { key: 'department', label: 'Department', sortable: true },
    { key: 'designation', label: 'Designation', sortable: true },
    { key: 'email', label: 'Email Address' },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (val) => {
        const styles = {
          Active: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/20',
          'On Leave': 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-100 dark:border-amber-950/20',
          Suspended: 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100 dark:border-rose-950/20'
        };
        return (
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${styles[val] || 'bg-slate-50 text-slate-500'}`}>
            {val}
          </span>
        );
      }
    }
  ];

  // Action Menu
  const tableActions = [
    {
      label: 'View',
      icon: <IoEyeOutline size={16} />,
      onClick: (row) => navigate(`/teachers/details/${row.id}`)
    },
    {
      label: 'Edit',
      icon: <IoCreateOutline size={16} />,
      onClick: (row) => {
        setSelectedTeacher(row);
        setIsFormOpen(true);
      }
    },
    {
      label: 'Delete',
      icon: <IoTrashOutline size={16} className="text-rose-500" />,
      onClick: (row) => {
        setTeacherToDelete(row);
        setIsDeleteOpen(true);
      }
    }
  ];

  // Filters Options
  const filterOptions = [
    {
      label: 'Department',
      key: 'department',
      options: [
        { label: 'Mathematics', value: 'Mathematics' },
        { label: 'Sciences', value: 'Sciences' },
        { label: 'Languages', value: 'Languages' },
        { label: 'Humanities', value: 'Humanities' },
        { label: 'Arts & Sports', value: 'Arts & Sports' }
      ]
    },
    {
      label: 'Status',
      key: 'status',
      options: [
        { label: 'Active', value: 'Active' },
        { label: 'On Leave', value: 'On Leave' },
        { label: 'Suspended', value: 'Suspended' }
      ]
    }
  ];

  // Statistics
  const activeCount = teachers.filter(t => t.status === 'Active').length;
  const leaveCount = teachers.filter(t => t.status === 'On Leave').length;
  const deptCount = new Set(teachers.map(t => t.department)).size;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-heading">
            Teacher Management
          </h1>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
            Audit school staff, update profiles, adjust salaries, and track attendance levels.
          </p>
        </div>

        {/* Toolbar */}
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
              setSelectedTeacher(null);
              setIsFormOpen(true);
            }}
            leftIcon={<IoPersonAddOutline size={15} />}
          >
            Add Teacher
          </Button>
        </div>
      </div>

      {/* Module Overview Statistics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Teachers"
          value={teachers.length}
          icon={IoPeopleOutline}
        />
        <StatCard
          title="Active Faculty"
          value={activeCount}
          icon={IoSchoolOutline}
          variant="success"
        />
        <StatCard
          title="On Leave"
          value={leaveCount}
          icon={IoWarningOutline}
          variant="warning"
        />
        <StatCard
          title="Departments"
          value={deptCount}
          icon={IoSchoolOutline}
          variant="info"
        />
      </div>

      {/* Table Section */}
      <div className="glass-card rounded-2xl p-6">
        <DataTable
          columns={columns}
          data={teachers}
          isLoading={isLoading}
          searchKey="name"
          searchPlaceholder="Search teacher by name..."
          filterOptions={filterOptions}
          actions={tableActions}
          defaultSortKey="empId"
          bulkActions={[
            { label: 'Delete Selected', onClick: handleBulkDelete }
          ]}
        />
      </div>

      {/* Add / Edit Drawer */}
      <Drawer
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedTeacher ? `Edit Teacher: ${selectedTeacher.name}` : 'Register New Teacher'}
        size="md"
      >
        <TeacherForm
          initialData={selectedTeacher}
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
            Are you sure you want to delete <strong className="text-slate-800 dark:text-slate-100 font-bold">{teacherToDelete?.name}</strong>'s faculty profile? This action will permanently wipe their schedules, leave histories, and payroll sheets.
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
