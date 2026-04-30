import { useState } from 'react';
import { JobOrderCard } from './JobOrderCard';
import { UserProfile } from './UserProfile';
import { InboxPanel } from './InboxPanel';
import { NewJobOrderForm, JobOrderFormData } from './NewJobOrderForm';
import { JobOrderDetailsModal } from './JobOrderDetailsModal';
import { UpdateStatusModal } from './UpdateStatusModal';
import { FilterModal, FilterOptions } from './FilterModal';

export interface JobOrder {
  id: string;
  title: string;
  vehicle: string;
  materialRequisitionStatus: 'Pending' | 'Approved' | 'Processing' | 'Completed';
  date: string;
  priority: 'Urgent' | 'Doable';
  description: string;
}

const mockJobOrders: JobOrder[] = [
  {
    id: 'JO-2026-001',
    title: 'Engine Oil Change',
    vehicle: 'Toyota Hilux - ABC 1234',
    materialRequisitionStatus: 'Approved',
    date: '2026-04-28',
    priority: 'Urgent',
    description: 'Routine engine oil change and filter replacement'
  },
  {
    id: 'JO-2026-002',
    title: 'Brake Pad Replacement',
    vehicle: 'Isuzu D-Max - XYZ 5678',
    materialRequisitionStatus: 'Processing',
    date: '2026-04-27',
    priority: 'Urgent',
    description: 'Front and rear brake pad replacement needed'
  },
  {
    id: 'JO-2026-003',
    title: 'Tire Rotation',
    vehicle: 'Mitsubishi L300 - DEF 9012',
    materialRequisitionStatus: 'Completed',
    date: '2026-04-26',
    priority: 'Doable',
    description: 'Regular tire rotation service'
  },
  {
    id: 'JO-2026-004',
    title: 'Air Conditioning Repair',
    vehicle: 'Ford Ranger - GHI 3456',
    materialRequisitionStatus: 'Pending',
    date: '2026-04-25',
    priority: 'Doable',
    description: 'AC not cooling properly, needs diagnostic check'
  },
  {
    id: 'JO-2026-005',
    title: 'Battery Replacement',
    vehicle: 'Nissan Navara - JKL 7890',
    materialRequisitionStatus: 'Approved',
    date: '2026-04-24',
    priority: 'Urgent',
    description: 'Battery showing signs of failure, immediate replacement needed'
  }
];

interface DashboardProps {
  onNavigateToSettings: () => void;
  onLogout: () => void;
}

export function Dashboard({ onNavigateToSettings, onLogout }: DashboardProps) {
  const [showInbox, setShowInbox] = useState(false);
  const [showNewJobOrderForm, setShowNewJobOrderForm] = useState(false);
  const [selectedJobOrder, setSelectedJobOrder] = useState<JobOrder | null>(null);
  const [jobOrderToUpdate, setJobOrderToUpdate] = useState<JobOrder | null>(null);
  const [jobOrders, setJobOrders] = useState<JobOrder[]>(mockJobOrders);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FilterOptions>({
    dateFrom: '',
    dateTo: '',
    priority: 'All',
    status: 'All'
  });

  const handleNewJobOrder = (formData: JobOrderFormData) => {
    console.log('New Job Order:', formData);
    // Here you would typically send the data to your backend
  };

  const handleViewDetails = (jobOrder: JobOrder) => {
    setSelectedJobOrder(jobOrder);
  };

  const handleUpdateStatus = (jobOrder: JobOrder) => {
    setJobOrderToUpdate(jobOrder);
  };

  const handleStatusUpdate = (jobOrderId: string, newStatus: JobOrder['materialRequisitionStatus']) => {
    setJobOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === jobOrderId
          ? { ...order, materialRequisitionStatus: newStatus }
          : order
      )
    );
  };

  const handleApplyFilter = (filters: FilterOptions) => {
    setActiveFilters(filters);
  };

  const filteredJobOrders = jobOrders.filter(order => {
    if (activeFilters.dateFrom && order.date < activeFilters.dateFrom) return false;
    if (activeFilters.dateTo && order.date > activeFilters.dateTo) return false;
    if (activeFilters.priority !== 'All' && order.priority !== activeFilters.priority) return false;
    if (activeFilters.status !== 'All' && order.materialRequisitionStatus !== activeFilters.status) return false;
    return true;
  });

  const hasActiveFilters = activeFilters.dateFrom || activeFilters.dateTo ||
                          activeFilters.priority !== 'All' || activeFilters.status !== 'All';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg">Motorpool Job Orders</h1>
                <p className="text-sm text-muted-foreground">Management Dashboard</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowInbox(!showInbox)}
                className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>

              <UserProfile onNavigateToSettings={onNavigateToSettings} onLogout={onLogout} />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2>Recent Job Orders</h2>
            <p className="text-muted-foreground mt-1">Track and manage motorpool maintenance requests</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowFilterModal(true)}
              className={`px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 ${
                hasActiveFilters ? 'border-blue-500 bg-blue-50' : 'border-border'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filter
              {hasActiveFilters && (
                <span className="ml-1 px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full">
                  Active
                </span>
              )}
            </button>
            <button
              onClick={() => setShowNewJobOrderForm(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              New Job Order
            </button>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mb-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-blue-700">
                  Showing {filteredJobOrders.length} of {jobOrders.length} job orders
                </p>
              </div>
              <button
                onClick={() => handleApplyFilter({ dateFrom: '', dateTo: '', priority: 'All', status: 'All' })}
                className="text-sm text-blue-600 hover:text-blue-800 underline"
              >
                Clear filters
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
          {filteredJobOrders.length > 0 ? (
            filteredJobOrders.map((order) => (
              <JobOrderCard
                key={order.id}
                jobOrder={order}
                onViewDetails={handleViewDetails}
                onUpdateStatus={handleUpdateStatus}
              />
            ))
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-border p-12 text-center">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mb-2">No job orders found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or create a new job order.</p>
            </div>
          )}
        </div>
      </div>

      {showInbox && (
        <InboxPanel onClose={() => setShowInbox(false)} />
      )}

      {showNewJobOrderForm && (
        <NewJobOrderForm
          onClose={() => setShowNewJobOrderForm(false)}
          onSubmit={handleNewJobOrder}
        />
      )}

      {selectedJobOrder && (
        <JobOrderDetailsModal
          jobOrder={selectedJobOrder}
          onClose={() => setSelectedJobOrder(null)}
        />
      )}

      {jobOrderToUpdate && (
        <UpdateStatusModal
          jobOrder={jobOrderToUpdate}
          onClose={() => setJobOrderToUpdate(null)}
          onUpdate={handleStatusUpdate}
        />
      )}

      {showFilterModal && (
        <FilterModal
          onClose={() => setShowFilterModal(false)}
          onApplyFilter={handleApplyFilter}
        />
      )}
    </div>
  );
}
