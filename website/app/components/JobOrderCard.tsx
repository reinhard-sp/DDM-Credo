import { JobOrder } from './Dashboard';

interface JobOrderCardProps {
  jobOrder: JobOrder;
  onViewDetails: (jobOrder: JobOrder) => void;
  onUpdateStatus: (jobOrder: JobOrder) => void;
}

export function JobOrderCard({ jobOrder, onViewDetails, onUpdateStatus }: JobOrderCardProps) {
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3>{jobOrder.title}</h3>
            <span className={`px-3 py-1 rounded-full text-sm border ${getPriorityColor(jobOrder.priority)}`}>
              {jobOrder.priority}
            </span>
          </div>

          <p className="text-muted-foreground mb-3">{jobOrder.vehicle}</p>

          <p className="text-sm mb-4">{jobOrder.description}</p>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-sm text-muted-foreground">{jobOrder.id}</span>
            </div>

            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm text-muted-foreground">{formatDate(jobOrder.date)}</span>
            </div>
          </div>
        </div>

        <div className="ml-6">
          <div className="text-right mb-2">
            <p className="text-sm text-muted-foreground mb-1">Material Requisition</p>
            <span className={`px-4 py-2 rounded-lg text-sm border inline-block ${getStatusColor(jobOrder.materialRequisitionStatus)}`}>
              {jobOrder.materialRequisitionStatus}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border flex gap-2">
        <button
          onClick={() => onViewDetails(jobOrder)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          View Details
        </button>
        <button
          onClick={() => onUpdateStatus(jobOrder)}
          className="px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition-colors"
        >
          Update Status
        </button>
      </div>
    </div>
  );
}
