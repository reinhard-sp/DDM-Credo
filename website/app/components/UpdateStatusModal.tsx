import { useState } from 'react';
import { JobOrder } from './Dashboard';

interface UpdateStatusModalProps {
  jobOrder: JobOrder;
  onClose: () => void;
  onUpdate: (jobOrderId: string, newStatus: JobOrder['materialRequisitionStatus']) => void;
}

export function UpdateStatusModal({ jobOrder, onClose, onUpdate }: UpdateStatusModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<JobOrder['materialRequisitionStatus']>(
    jobOrder.materialRequisitionStatus
  );

  const handleSubmit = () => {
    onUpdate(jobOrder.id, selectedStatus);
    onClose();
  };

  const statusOptions: JobOrder['materialRequisitionStatus'][] = [
    'Pending',
    'Approved',
    'Processing',
    'Completed'
  ];

  const getStatusColor = (status: JobOrder['materialRequisitionStatus']) => {
    switch (status) {
      case 'Pending':
        return 'border-yellow-300 bg-yellow-50 hover:bg-yellow-100';
      case 'Approved':
        return 'border-green-300 bg-green-50 hover:bg-green-100';
      case 'Processing':
        return 'border-blue-300 bg-blue-50 hover:bg-blue-100';
      case 'Completed':
        return 'border-gray-300 bg-gray-50 hover:bg-gray-100';
      default:
        return 'border-gray-300 bg-gray-50 hover:bg-gray-100';
    }
  };

  const getStatusIcon = (status: JobOrder['materialRequisitionStatus']) => {
    switch (status) {
      case 'Pending':
        return (
          <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'Approved':
        return (
          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'Processing':
        return (
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        );
      case 'Completed':
        return (
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-30"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl">
          <div className="border-b border-border p-6 flex items-center justify-between">
            <div>
              <h2>Update Material Requisition Status</h2>
              <p className="text-sm text-muted-foreground mt-1">{jobOrder.id} - {jobOrder.title}</p>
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

          <div className="p-6">
            <div className="mb-6">
              <h4 className="mb-4">Select New Status</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Choose the new material requisition status for this job order.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {statusOptions.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedStatus === status
                      ? 'border-blue-500 ring-2 ring-blue-200'
                      : getStatusColor(status)
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      {getStatusIcon(status)}
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-medium">{status}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {status === 'Pending' && 'Awaiting approval'}
                        {status === 'Approved' && 'Materials approved'}
                        {status === 'Processing' && 'Currently processing'}
                        {status === 'Completed' && 'Work completed'}
                      </p>
                    </div>
                    {selectedStatus === status && (
                      <div className="flex-shrink-0">
                        <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-sm text-blue-700">
                  <p className="font-medium mb-1">Note:</p>
                  <p>Updating the status will notify relevant team members and update the job order timeline.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex gap-3 justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-border rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={selectedStatus === jobOrder.materialRequisitionStatus}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
