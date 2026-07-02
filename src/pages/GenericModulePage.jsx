import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { MODULE_CONFIGS } from '../constants/moduleConfig';
import { StatCard } from '../components/dashboard/StatCard';
import { DataTable } from '../components/ui/DataTable';
import { Button } from '../components/ui/Button';
import { Drawer } from '../components/ui/Drawer';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Loader } from '../components/ui/Loader';
import { useForm } from 'react-hook-form';
import { useTheme } from '../contexts/ThemeContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, BarChart, Bar, Legend
} from 'recharts';
import { 
  IoCloudDownloadOutline, IoCloudUploadOutline, IoPrintOutline, IoAddCircleOutline,
  IoEyeOutline, IoCreateOutline, IoTrashOutline 
} from 'react-icons/io5';
import toast from 'react-hot-toast';

export default function GenericModulePage() {
  const location = useLocation();
  const { isDark } = useTheme();

  // Determine active module from pathname
  const moduleKey = useMemo(() => {
    return location.pathname.substring(1);
  }, [location.pathname]);

  const config = useMemo(() => {
    return MODULE_CONFIGS[moduleKey];
  }, [moduleKey]);

  // Data State
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form Drawer State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null); // null: Add, object: Edit
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);

  // View Details Modal State
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [itemDetails, setItemDetails] = useState(null);

  // Delete Modal State
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  // Sync / Load data from localStorage
  const loadModuleData = () => {
    if (!config) return;
    setLoading(true);
    try {
      const storageKey = `erp_module_${moduleKey}`;
      const savedData = localStorage.getItem(storageKey);
      if (savedData) {
        setData(JSON.parse(savedData));
      } else {
        localStorage.setItem(storageKey, JSON.stringify(config.mockData));
        setData(config.mockData);
      }
    } catch (err) {
      toast.error('Failed to load module ledger.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadModuleData();
    reset();
  }, [moduleKey, config]);

  // Pre-fill form drawer
  useEffect(() => {
    if (selectedItem) {
      reset(selectedItem);
    } else {
      reset({});
    }
  }, [selectedItem, reset, isFormOpen]);

  if (!config) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-slate-400">
        Module configuration missing or route not mapped.
      </div>
    );
  }

  // Save changes to localStorage
  const saveToStorage = (updatedList) => {
    const storageKey = `erp_module_${moduleKey}`;
    localStorage.setItem(storageKey, JSON.stringify(updatedList));
    setData(updatedList);
  };

  // Form submit handler
  const onFormSubmit = async (formData) => {
    setIsSubmitLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API
      let updatedData = [...data];
      
      if (selectedItem) {
        // Edit Mode
        updatedData = updatedData.map(item => 
          item.id === selectedItem.id ? { ...item, ...formData } : item
        );
        toast.success('Record updated successfully!');
      } else {
        // Create Mode
        const newItem = {
          ...formData,
          id: `${moduleKey.substring(0, 3)}-${Math.random().toString(36).substr(2, 9)}`
        };
        updatedData.push(newItem);
        toast.success('New record created successfully!');
      }
      
      saveToStorage(updatedData);
      setIsFormOpen(false);
      setSelectedItem(null);
    } catch (err) {
      toast.error('Failed to process request.');
    } finally {
      setIsSubmitLoading(false);
    }
  };

  // Delete handler
  const onDeleteConfirm = async () => {
    if (!itemToDelete) return;
    setIsDeleteLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 600)); // Simulate API
      const updatedData = data.filter(item => item.id !== itemToDelete.id);
      saveToStorage(updatedData);
      toast.success('Record deleted successfully.');
      setIsDeleteOpen(false);
      setItemToDelete(null);
    } catch (err) {
      toast.error('Failed to delete record.');
    } finally {
      setIsDeleteLoading(false);
    }
  };

  // Bulk actions delete
  const handleBulkDelete = (ids) => {
    if (window.confirm(`Are you sure you want to delete ${ids.length} selected items?`)) {
      const updatedData = data.filter(item => !ids.includes(item.id));
      saveToStorage(updatedData);
      toast.success(`Deleted ${ids.length} records successfully.`);
    }
  };

  // Calculations for Stat Cards
  const statsValues = config.stats.map(stat => {
    let value = 0;
    if (stat.key === 'total') {
      value = data.length;
    } else if (stat.key === 'revenue' || stat.key === 'collected' || stat.key === 'pending' || stat.key === 'profit' || stat.key === 'expenses') {
      // Calculate sums for monetary categories
      if (stat.key === 'revenue' || stat.key === 'total' || stat.key === 'collected') {
        const sum = data.reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
        value = `₹${sum.toLocaleString()}`;
      } else if (stat.key === 'expenses') {
        const sum = data.filter(d => d.type === 'Expense').reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
        value = `₹${sum.toLocaleString()}`;
      } else if (stat.key === 'profit') {
        const inc = data.filter(d => d.type === 'Income').reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
        const exp = data.filter(d => d.type === 'Expense').reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
        value = `₹${(inc - exp).toLocaleString()}`;
      } else {
        const sum = data.filter(d => d.status === 'Unpaid' || d.status === 'Overdue').reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
        value = `₹${sum.toLocaleString()}`;
      }
    } else {
      // Count statuses matching key
      const matchKey = stat.key.charAt(0).toUpperCase() + stat.key.slice(1);
      const count = data.filter(d => String(d.status).toLowerCase() === stat.key.toLowerCase()).length;
      value = count;
    }
    return { ...stat, value };
  });

  // Table row actions
  const tableActions = [
    {
      label: 'View',
      icon: <IoEyeOutline size={16} />,
      onClick: (row) => {
        setItemDetails(row);
        setIsDetailsOpen(true);
      }
    },
    {
      label: 'Edit',
      icon: <IoCreateOutline size={16} />,
      onClick: (row) => {
        setSelectedItem(row);
        setIsFormOpen(true);
      }
    },
    {
      label: 'Delete',
      icon: <IoTrashOutline size={16} className="text-rose-500" />,
      onClick: (row) => {
        setItemToDelete(row);
        setIsDeleteOpen(true);
      }
    }
  ];

  // Resolve DataTable column components
  const resolvedColumns = config.columns.map(col => {
    if (col.badge) {
      return {
        ...col,
        render: (val) => {
          const styles = {
            Approved: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/20',
            Present: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/20',
            Checked: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/20',
            Paid: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/20',
            Income: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/20',
            Active: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/20',
            Available: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-950/20',
            Pending: 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-100 dark:border-amber-950/20',
            Late: 'bg-sky-50 text-sky-600 dark:bg-sky-950/20 dark:text-sky-400 border border-sky-100 dark:border-sky-950/20',
            Unpaid: 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-100 dark:border-amber-950/20',
            'On Leave': 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-100 dark:border-amber-950/20',
            Rejected: 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100 dark:border-rose-950/20',
            Absent: 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100 dark:border-rose-950/20',
            Overdue: 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100 dark:border-rose-950/20',
            Expense: 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100 dark:border-rose-950/20',
            'High Urgency': 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100 dark:border-rose-950/20',
            Normal: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
          };
          return (
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${styles[val] || 'bg-slate-100 text-slate-600'}`}>
              {val}
            </span>
          );
        }
      };
    }
    return col;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-heading">
            {config.title}
          </h1>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
            School ERP database records registry.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success('CSV import simulated successfully.')}
            leftIcon={<IoCloudUploadOutline size={15} />}
          >
            Import
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success('CSV exported successfully.')}
            leftIcon={<IoCloudDownloadOutline size={15} />}
          >
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success('System print preview loaded.')}
            leftIcon={<IoPrintOutline size={15} />}
          >
            Print
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setSelectedItem(null);
              setIsFormOpen(true);
            }}
            leftIcon={<IoAddCircleOutline size={15} />}
          >
            Add Record
          </Button>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statsValues.map((stat, i) => (
          <StatCard
            key={i}
            title={stat.label}
            value={stat.value}
            icon={stat.icon}
            variant={stat.variant}
          />
        ))}
      </div>

      {/* Visual Analytics Chart Card */}
      {config.chartData && (
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-4">
            {config.chartTitle}
          </h3>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              {config.chartType === 'line' ? (
                <LineChart data={config.chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} vertical={false} />
                  <XAxis dataKey="name" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} />
                  <YAxis stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#334155' : '#e2e8f0', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} />
                </LineChart>
              ) : config.chartType === 'bar' ? (
                <BarChart data={config.chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} vertical={false} />
                  <XAxis dataKey="name" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} />
                  <YAxis stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#334155' : '#e2e8f0', borderRadius: '12px' }} />
                  <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <AreaChart data={config.chartData}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} vertical={false} />
                  <XAxis dataKey="name" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} />
                  <YAxis stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#334155' : '#e2e8f0', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorVal)" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Main Table Card */}
      <div className="glass-card rounded-2xl p-6">
        {loading ? (
          <div className="h-40 flex items-center justify-center">
            <Loader size="sm" />
          </div>
        ) : (
          <DataTable
            columns={resolvedColumns}
            data={data}
            searchKey={config.defaultSortKey}
            searchPlaceholder={`Search by ${config.defaultSortKey}...`}
            filterOptions={config.filters}
            actions={tableActions}
            defaultSortKey={config.defaultSortKey}
            bulkActions={[
              { label: 'Delete Selected', onClick: handleBulkDelete }
            ]}
          />
        )}
      </div>

      {/* Slide-out Form Drawer */}
      <Drawer
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedItem ? 'Edit Record' : 'Add New Record'}
        size="md"
      >
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 pt-2">
          {config.fields.map(field => {
            const validationRules = { required: field.required ? 'This field is required' : false };
            
            if (field.type === 'select') {
              const options = field.options.map(opt => ({ label: opt, value: opt }));
              return (
                <Select
                  key={field.name}
                  label={field.label}
                  placeholder={`Select ${field.label}...`}
                  options={options}
                  error={errors[field.name]?.message}
                  {...register(field.name, validationRules)}
                />
              );
            }

            if (field.type === 'textarea') {
              return (
                <div key={field.name} className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 tracking-wide uppercase">
                    {field.label}
                  </label>
                  <textarea
                    placeholder={`Enter ${field.label}...`}
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-all duration-200 outline-none text-sm text-slate-800 dark:text-slate-100 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    {...register(field.name, validationRules)}
                  />
                  {errors[field.name]?.message && (
                    <span className="text-xs text-rose-500 font-medium">{errors[field.name].message}</span>
                  )}
                </div>
              );
            }

            return (
              <Input
                key={field.name}
                label={field.label}
                type={field.type}
                placeholder={`Enter ${field.label}...`}
                error={errors[field.name]?.message}
                {...register(field.name, validationRules)}
              />
            );
          })}

          <div className="flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-800 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsFormOpen(false)}
              disabled={isSubmitLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitLoading}
            >
              {selectedItem ? 'Save Changes' : 'Create Record'}
            </Button>
          </div>
        </form>
      </Drawer>

      {/* Details View Modal */}
      <Modal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        title="Record Detailed Ledger"
        size="md"
      >
        {itemDetails && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(itemDetails).map(([key, val]) => {
                if (key === 'id') return null;
                const displayName = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                return (
                  <div key={key} className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900/5">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">{displayName}</span>
                    <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100 mt-1 block">
                      {String(val)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800/80">
              <Button
                variant="outline"
                onClick={() => setIsDetailsOpen(false)}
              >
                Close View
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        title="Confirm Record Deletion"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
            Are you sure you want to delete this record? This action will permanently remove it from the school databases.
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
              onClick={onDeleteConfirm}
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
