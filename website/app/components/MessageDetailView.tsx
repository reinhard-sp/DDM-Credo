interface Message {
  id: string;
  subject: string;
  sender: string;
  preview: string;
  fullMessage: string;
  time: string;
  isRead: boolean;
  jobOrderId?: string;
  messageType: 'warehouse_reply' | 'system' | 'notification';
}

interface MessageDetailViewProps {
  message: Message;
  onBack: () => void;
  onMarkAsRead: (messageId: string) => void;
  onMarkAsUnread: (messageId: string) => void;
}

export function MessageDetailView({ message, onBack, onMarkAsRead, onMarkAsUnread }: MessageDetailViewProps) {
  const formatDate = (timeString: string) => {
    // For demo purposes, showing the time string as is
    return timeString;
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back to Inbox</span>
        </button>

        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="mb-2">{message.subject}</h3>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-sm text-muted-foreground">{message.sender}</p>
              {message.messageType === 'warehouse_reply' && (
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full border border-green-200">
                  Warehouse
                </span>
              )}
              {message.jobOrderId && (
                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full border border-blue-200">
                  {message.jobOrderId}
                </span>
              )}
            </div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4">{formatDate(message.time)}</p>

        <div className="flex gap-2">
          {message.isRead ? (
            <button
              onClick={() => onMarkAsUnread(message.id)}
              className="px-3 py-1.5 text-sm border border-border rounded-lg hover:bg-gray-50 transition-colors"
            >
              Mark as Unread
            </button>
          ) : (
            <button
              onClick={() => onMarkAsRead(message.id)}
              className="px-3 py-1.5 text-sm border border-border rounded-lg hover:bg-gray-50 transition-colors"
            >
              Mark as Read
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="bg-white rounded-lg border border-border p-6">
          <p className="whitespace-pre-wrap leading-relaxed">{message.fullMessage}</p>
        </div>

        {message.jobOrderId && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-900 mb-1">Related Job Order</p>
                <p className="text-sm text-blue-700">This message is related to job order {message.jobOrderId}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
