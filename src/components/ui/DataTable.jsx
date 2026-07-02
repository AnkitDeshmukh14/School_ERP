import React, { useState, useMemo } from 'react';
import { IoSearchOutline, IoChevronBackOutline, IoChevronForwardOutline, IoFunnelOutline } from 'react-icons/io5';
import { Button } from './Button';
import { Input } from './Input';
import { Skeleton } from './Skeleton';
import { cn } from '../../utils/cn';

export function DataTable({
  columns = [],
  data = [],
  isLoading = false,
  searchPlaceholder = 'Search records...',
  searchKey,
  onRowClick,
  bulkActions = [],
  filterOptions = [], // { label, key, options: [{label, value}] }
  actions = [], // { label, icon, onClick, variant }
  defaultSortKey,
  defaultSortOrder = 'asc'
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState({});
  const [sortKey, setSortKey] = useState(defaultSortKey);
  const [sortOrder, setSortOrder] = useState(defaultSortOrder);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Reset pagination on search/filter change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (key, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [key]: value
    }));
    setCurrentPage(1);
  };

  // Sorting Handler
  const handleSort = (key) => {
    if (!key) return;
    if (sortKey === key) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  // Filtered and Sorted Data
  const processedData = useMemo(() => {
    let result = [...data];

    // Search Filter
    if (searchTerm && searchKey) {
      result = result.filter(item => {
        const val = item[searchKey];
        return val ? String(val).toLowerCase().includes(searchTerm.toLowerCase()) : false;
      });
    }

    // Dropdown Filters
    Object.entries(selectedFilters).forEach(([key, val]) => {
      if (val) {
        result = result.filter(item => String(item[key]) === String(val));
      }
    });

    // Sorting
    if (sortKey) {
      result.sort((a, b) => {
        let valA = a[sortKey];
        let valB = b[sortKey];

        if (typeof valA === 'string') {
          return sortOrder === 'asc' 
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        } else {
          return sortOrder === 'asc' ? valA - valB : valB - valA;
        }
      });
    }

    return result;
  }, [data, searchTerm, searchKey, selectedFilters, sortKey, sortOrder]);

  // Pagination Slice
  const totalPages = Math.ceil(processedData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return processedData.slice(start, start + itemsPerPage);
  }, [processedData, currentPage]);

  // Bulk Actions Handlers
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(paginatedData.map(item => item.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="w-full space-y-4">
      {/* Table Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        {searchKey && (
          <div className="w-full md:w-80">
            <Input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={handleSearchChange}
              leftIcon={<IoSearchOutline size={18} />}
              className="w-full bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800 focus:bg-white"
            />
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {filterOptions.map(filter => (
            <div key={filter.key} className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase flex items-center gap-1">
                <IoFunnelOutline size={12} /> {filter.label}
              </span>
              <select
                value={selectedFilters[filter.key] || ''}
                onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                className="text-xs bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 rounded-lg px-2.5 py-1.5 outline-none font-medium text-slate-600 dark:text-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              >
                <option value="">All</option>
                {filter.options.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          ))}

          {/* Bulk Actions */}
          {selectedRows.length > 0 && bulkActions.map(action => (
            <Button
              key={action.label}
              variant="outline"
              size="sm"
              className="text-xs py-1.5 px-3 hover:bg-slate-100 hover:text-slate-800 border-dashed"
              onClick={() => {
                action.onClick(selectedRows);
                setSelectedRows([]);
              }}
            >
              {action.label} ({selectedRows.length})
            </Button>
          ))}
        </div>
      </div>

      {/* Table Element */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/60 dark:border-slate-800 glass-card">
        <table className="w-full border-collapse text-left text-sm text-slate-500 dark:text-slate-400">
          <thead className="bg-slate-50/50 dark:bg-slate-900/30 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-200/60 dark:border-slate-800">
            <tr>
              {bulkActions.length > 0 && (
                <th className="px-6 py-4 w-12">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === paginatedData.length && paginatedData.length > 0}
                    onChange={handleSelectAll}
                    className="rounded text-brand-600 focus:ring-brand-500 border-slate-300 dark:border-slate-700 bg-transparent h-4 w-4 cursor-pointer"
                  />
                </th>
              )}
              {columns.map(col => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.sortable ? col.key : null)}
                  className={cn(
                    "px-6 py-4 select-none",
                    col.sortable ? "cursor-pointer hover:text-slate-800 dark:hover:text-slate-200" : ""
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && sortKey === col.key && (
                      <span className="text-brand-500">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </div>
                </th>
              ))}
              {actions.length > 0 && <th className="px-6 py-4 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {isLoading ? (
              [...Array(5)].map((_, index) => (
                <tr key={index}>
                  {bulkActions.length > 0 && <td className="px-6 py-4"><Skeleton className="h-4 w-4" /></td>}
                  {columns.map(col => (
                    <td key={col.key} className="px-6 py-4"><Skeleton className="h-4 w-full" /></td>
                  ))}
                  {actions.length > 0 && <td className="px-6 py-4 text-right"><Skeleton className="h-4 w-16 ml-auto" /></td>}
                </tr>
              ))
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (bulkActions.length > 0 ? 1 : 0) + (actions.length > 0 ? 1 : 0)} className="px-6 py-12 text-center">
                  <p className="text-slate-400 dark:text-slate-500 font-medium">No records found matching criteria.</p>
                </td>
              </tr>
            ) : (
              paginatedData.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={cn(
                    "hover:bg-slate-50/40 dark:hover:bg-slate-800/10 transition-colors",
                    onRowClick ? "cursor-pointer" : ""
                  )}
                >
                  {bulkActions.length > 0 && (
                    <td className="px-6 py-4 w-12" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(row.id)}
                        onChange={() => handleSelectRow(row.id)}
                        className="rounded text-brand-600 focus:ring-brand-500 border-slate-300 dark:border-slate-700 bg-transparent h-4 w-4 cursor-pointer"
                      />
                    </td>
                  )}
                  {columns.map(col => (
                    <td key={col.key} className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                  {actions.length > 0 && (
                    <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        {actions.map((act, i) => (
                          <Button
                            key={i}
                            variant={act.variant || 'ghost'}
                            size="sm"
                            className="p-1.5 h-8 w-8 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                            onClick={() => act.onClick(row)}
                            title={act.label}
                          >
                            {act.icon ? act.icon : act.label}
                          </Button>
                        ))}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Table Pagination */}
      {!isLoading && totalPages > 1 && (
        <div className="flex items-center justify-between px-2">
          <span className="text-xs font-medium text-slate-400">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, processedData.length)} of {processedData.length} entries
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              className="p-1 h-8 w-8 rounded-lg"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <IoChevronBackOutline size={16} />
            </Button>
            {[...Array(totalPages)].map((_, i) => {
              const pageNum = i + 1;
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? 'primary' : 'ghost'}
                  size="sm"
                  className="h-8 w-8 text-xs font-semibold rounded-lg"
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </Button>
              );
            })}
            <Button
              variant="outline"
              size="sm"
              className="p-1 h-8 w-8 rounded-lg"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              <IoChevronForwardOutline size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
