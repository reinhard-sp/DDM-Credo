import { useState } from 'react';
import { JobOrder } from './Dashboard';

interface FilterModalProps {
  onClose: () => void;
  onApplyFilter: (filters: FilterOptions) => void;
}

export interface FilterOptions {
  dateFrom: string;
  dateTo: string;
  priority: 'All' | 'Urgent' | 'Doable';
  status: 'All' | JobOrder['materialRequisitionStatus'];
}

export function FilterModal({ onClose, onApplyFilter }: FilterModalProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    dateFrom: '',
    dateTo: '',
    priority: 'All',
    status: 'All'
  });

  const handleApply = () => {
    onApplyFilter(filters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: FilterOptions = {
      dateFrom: '',
      dateTo: '',
      priority: 'All',
      status: 'All'
    };
    setFilters(resetFilters);
    onApplyFilter(resetFilters);
    onClose();
  };

  const handleChange = (field: keyof FilterOptions, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-30"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg">
          <div className="border-b border-border p-6 flex items-center justify-between">
            <div>
              <h2>Filter Job Orders</h2>
              <p className="text-sm text-muted-foreground mt-1">Apply filters to narrow down results</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h4 className="mb-4">Date Range</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dateFrom" className="block mb-2 text-sm">From</label>
                  <input
                    id="dateFrom"
                    type="date"
                    value={filters.dateFrom}
                    onChange={(e) => handleChange('dateFrom', e.target.value)}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="dateTo" className="block mb-2 text-sm">To</label>
                  <input
                    id="dateTo"
                    type="date"
                    value={filters.dateTo}
                    onChange={(e) => handleChange('dateTo', e.target.value)}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-4">Priority Level</h4>
              <div className="grid grid-cols-3 gap-3">
                {(['All', 'Urgent', 'Doable'] as const).map((priority) => (
                  <button
                    key={priority}
                    type="button"
                    onClick={() => handleChange('priority', priority)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      filters.priority === priority
                        ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                        : 'border-border bg-white hover:bg-gray-50'
                    }`}
                  >
                    <p className="text-sm font-medium">{priority}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4">Material Requisition Status</h4>
              <div className="grid grid-cols-2 gap-3">
                {(['All', 'Pending', 'Approved', 'Processing', 'Completed'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => handleChange('status', status)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      filters.status === status
                        ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                        : 'border-border bg-white hover:bg-gray-50'
                    }`}
                  >
                    <p className="text-sm font-medium">{status}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-border flex gap-3 justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-2 border border-border rounded-lg hover:bg-gray-50 transition-colors"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
