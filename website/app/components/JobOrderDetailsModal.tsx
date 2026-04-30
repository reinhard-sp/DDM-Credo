import { JobOrder } from './Dashboard';

interface JobOrderDetailsModalProps {
  jobOrder: JobOrder;
  onClose: () => void;
}

export function JobOrderDetailsModal({ jobOrder, onClose }: JobOrderDetailsModalProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: JobOrder['materialRequisitionStatus']) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Processing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: JobOrder['priority']) => {
    return priority === 'Urgent'
      ? 'bg-red-100 text-red-800 border-red-200'
      : 'bg-blue-100 text-blue-800 border-blue-200';
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-30"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-border p-6 flex items-center justify-between">
            <div>
              <h2>Job Order Details</h2>
              <p className="text-sm text-muted-foreground mt-1">{jobOrder.id}</p>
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
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-blue-900 mb-2">{jobOrder.title}</h3>
                  <p className="text-blue-700">{jobOrder.vehicle}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm border ${getPriorityColor(jobOrder.priority)}`}>
                    {jobOrder.priority}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="mb-4">Job Order Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Job Order ID</p>
                    <p className="font-medium">{jobOrder.id}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Date</p>
                    <p className="font-medium">{formatDate(jobOrder.date)}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Vehicle</p>
                    <p className="font-medium">{jobOrder.vehicle}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Priority Level</p>
                    <span className={`px-3 py-1 rounded-full text-sm border inline-block ${getPriorityColor(jobOrder.priority)}`}>
                      {jobOrder.priority}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="mb-4">Material Requisition Status</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">Current Status</p>
                      <span className={`px-4 py-2 rounded-lg text-sm border inline-block ${getStatusColor(jobOrder.materialRequisitionStatus)}`}>
                        {jobOrder.materialRequisitionStatus}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="mb-4">Description</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="whitespace-pre-wrap">{jobOrder.description}</p>
                </div>
              </div>

              <div>
                <h4 className="mb-4">Timeline</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm">Job Order Created</p>
                      <p className="text-sm text-muted-foreground">{formatDate(jobOrder.date)}</p>
                    </div>
                  </div>
                  {jobOrder.materialRequisitionStatus !== 'Pending' && (
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm">Status Updated to {jobOrder.materialRequisitionStatus}</p>
                        <p className="text-sm text-muted-foreground">Recent</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex gap-3 justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2 border border-border rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Print Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
