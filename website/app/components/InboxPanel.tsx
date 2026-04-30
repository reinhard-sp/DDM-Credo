import { useState } from 'react';
import { MessageDetailView } from './MessageDetailView';

interface InboxPanelProps {
  onClose: () => void;
}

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

const initialMessages: Message[] = [
  {
    id: '1',
    subject: 'RE: JO-2026-002 - Material Available',
    sender: 'Warehouse Department',
    preview: 'Brake pads for Isuzu D-Max are now in stock. We can proceed with the installation. Estimated completion: 2 days.',
    fullMessage: `Dear Motorpool Team,

Good news! The brake pads for Isuzu D-Max (XYZ 5678) have arrived and are now in stock at our warehouse.

Details:
- Item: Front and Rear Brake Pads
- Quantity: 2 sets
- Brand: Premium Grade
- Location: Warehouse Bay 3, Shelf B-12

We can proceed with the installation as requested. Our technician is available and the estimated completion time is 2 days from the start date.

Please confirm the installation schedule at your earliest convenience.

Best regards,
Warehouse Department`,
    time: '10 mins ago',
    isRead: false,
    jobOrderId: 'JO-2026-002',
    messageType: 'warehouse_reply'
  },
  {
    id: '2',
    subject: 'RE: JO-2026-005 - Battery Order Confirmed',
    sender: 'Warehouse Department',
    preview: 'Battery for Nissan Navara has been ordered from supplier. Expected arrival: April 30, 2026. Will notify upon receipt.',
    fullMessage: `Dear Motorpool Team,

This is to confirm that the battery replacement for Nissan Navara (JKL 7890) has been ordered from our trusted supplier.

Order Details:
- Item: Heavy-Duty Vehicle Battery 12V 100Ah
- Supplier: AutoParts Plus Inc.
- Order Number: #BP-2026-4892
- Expected Arrival: April 30, 2026
- Tracking Number: Will be provided upon shipment

The battery is currently in transit and we expect it to arrive by the end of this week. We will notify you immediately upon receipt so we can schedule the replacement.

Given the urgency marked on this job order, we have requested expedited shipping.

Best regards,
Warehouse Department`,
    time: '45 mins ago',
    isRead: false,
    jobOrderId: 'JO-2026-005',
    messageType: 'warehouse_reply'
  },
  {
    id: '3',
    subject: 'RE: JO-2026-004 - Diagnostic Required',
    sender: 'Warehouse Department',
    preview: 'Before ordering AC parts, we need to complete diagnostic check. Can you schedule the vehicle for inspection tomorrow morning?',
    fullMessage: `Dear Motorpool Team,

Regarding the Air Conditioning repair for Ford Ranger (GHI 3456), we need to perform a diagnostic check before ordering any parts.

Reason:
AC issues can stem from multiple causes (compressor, refrigerant leak, electrical issues, etc.), and we want to ensure we order the correct parts the first time to avoid delays and unnecessary costs.

Diagnostic Process:
- Visual inspection of AC system
- Pressure test for refrigerant leaks
- Compressor functionality check
- Electrical system verification
- Estimated time: 2-3 hours

Available Schedule:
Can you bring the vehicle to our service bay tomorrow morning (May 1, 2026) at 8:00 AM? Our senior technician will be available to conduct a thorough diagnostic.

Once we identify the issue, we'll provide you with a detailed parts list and cost estimate.

Please confirm the appointment.

Best regards,
Warehouse Department`,
    time: '2 hours ago',
    isRead: false,
    jobOrderId: 'JO-2026-004',
    messageType: 'warehouse_reply'
  },
  {
    id: '4',
    subject: 'Job Order JO-2026-001 Completed',
    sender: 'Maintenance Team',
    preview: 'Engine oil change for Toyota Hilux has been completed. Please review and close the job order.',
    fullMessage: `Dear Motorpool Manager,

The engine oil change service for Toyota Hilux (ABC 1234) has been successfully completed.

Service Summary:
- Oil drained and replaced with synthetic 5W-30
- Oil filter replaced
- Fluid levels checked and topped up
- Basic vehicle inspection performed
- Next service due: 5,000 km or 6 months

Work completed by: Technician Mario Santos
Quality checked by: Supervisor Ana Cruz
Completion time: 1.5 hours

The vehicle is now ready for operation and has been parked in the motorpool lot.

Please review the service documentation and close this job order at your convenience.

Best regards,
Maintenance Team`,
    time: '3 hours ago',
    isRead: false,
    jobOrderId: 'JO-2026-001',
    messageType: 'notification'
  },
  {
    id: '5',
    subject: 'RE: JO-2026-003 - Material Delay',
    sender: 'Warehouse Department',
    preview: 'The tire rotation service materials are delayed. New estimated delivery: May 2, 2026. Apologies for the inconvenience.',
    fullMessage: `Dear Motorpool Team,

We regret to inform you that there is a delay in the tire rotation service for Mitsubishi L300 (DEF 9012).

Situation:
The specialized tire balancing equipment required for this service is currently undergoing calibration and maintenance. This is a necessary procedure to ensure accurate and safe tire service.

Revised Timeline:
- Equipment maintenance completion: May 1, 2026
- Service availability: May 2, 2026
- Estimated service duration: 2 hours

We sincerely apologize for any inconvenience this may cause. The delay is necessary to maintain our quality standards and ensure vehicle safety.

We appreciate your understanding and patience.

Best regards,
Warehouse Department`,
    time: 'Yesterday',
    isRead: true,
    jobOrderId: 'JO-2026-003',
    messageType: 'warehouse_reply'
  },
  {
    id: '6',
    subject: 'Weekly Inventory Update',
    sender: 'Admin Office',
    preview: 'Please review the upcoming maintenance schedule for next week and confirm availability.',
    fullMessage: `Dear Team,

This is your weekly inventory and maintenance schedule update for the week of May 5-9, 2026.

Scheduled Maintenance:
- Monday: 2 vehicles scheduled
- Tuesday: 1 vehicle scheduled
- Wednesday: 3 vehicles scheduled
- Thursday: 1 vehicle scheduled
- Friday: Parts inventory audit

Inventory Status:
- Oil filters: 85% stock
- Brake pads: 60% stock (reorder initiated)
- Air filters: 95% stock
- Batteries: 40% stock (shipment arriving this week)

Please review and confirm your availability for the scheduled services. Any changes should be reported to the admin office by end of day Friday.

Thank you,
Admin Office`,
    time: '2 days ago',
    isRead: true,
    messageType: 'system'
  }
];

export function InboxPanel({ onClose }: InboxPanelProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const unreadCount = messages.filter(m => !m.isRead).length;
  const warehouseReplies = messages.filter(m => m.messageType === 'warehouse_reply');

  const displayedMessages = showUnreadOnly
    ? messages.filter(m => !m.isRead)
    : messages;

  const handleMessageClick = (message: Message) => {
    setSelectedMessage(message);
    // Automatically mark as read when opened
    if (!message.isRead) {
      handleMarkAsRead(message.id);
    }
  };

  const handleMarkAsRead = (messageId: string) => {
    setMessages(prev => prev.map(msg =>
      msg.id === messageId ? { ...msg, isRead: true } : msg
    ));
  };

  const handleMarkAsUnread = (messageId: string) => {
    setMessages(prev => prev.map(msg =>
      msg.id === messageId ? { ...msg, isRead: false } : msg
    ));
  };

  const handleMarkAllAsRead = () => {
    setMessages(prev => prev.map(msg => ({ ...msg, isRead: true })));
  };

  const handleMarkAllAsUnread = () => {
    setMessages(prev => prev.map(msg => ({ ...msg, isRead: false })));
  };

  if (selectedMessage) {
    return (
      <>
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={onClose}
        />
        <div className="fixed right-0 top-0 h-full w-full max-w-2xl bg-white shadow-2xl z-30">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2>Message</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <MessageDetailView
            message={selectedMessage}
            onBack={() => setSelectedMessage(null)}
            onMarkAsRead={handleMarkAsRead}
            onMarkAsUnread={handleMarkAsUnread}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-20"
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-30 flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2>Inbox</h2>
              <p className="text-sm text-muted-foreground mt-1">{unreadCount} unread messages</p>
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

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleMarkAllAsRead}
              className="px-3 py-1.5 text-sm bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors"
            >
              Mark All as Read
            </button>
            <button
              onClick={handleMarkAllAsUnread}
              className="px-3 py-1.5 text-sm bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors"
            >
              Mark All as Unread
            </button>
            <button
              onClick={() => setShowUnreadOnly(!showUnreadOnly)}
              className={`px-3 py-1.5 text-sm border rounded-lg transition-colors ${
                showUnreadOnly
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white border-border hover:bg-gray-50'
              }`}
            >
              {showUnreadOnly ? 'Show All' : 'Unread Only'}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4 bg-blue-50 border-b border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <h3 className="text-blue-900">Warehouse Replies ({warehouseReplies.length})</h3>
            </div>
            <p className="text-sm text-blue-700">Messages from warehouse regarding your job orders</p>
          </div>

          {displayedMessages.length === 0 ? (
            <div className="p-12 text-center">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p className="text-muted-foreground">No unread messages</p>
            </div>
          ) : (
            displayedMessages.map((message) => (
              <div
                key={message.id}
                onClick={() => handleMessageClick(message)}
                className={`p-4 border-b border-border hover:bg-gray-50 cursor-pointer transition-colors ${
                  !message.isRead ? 'bg-blue-50' : ''
                }`}
              >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 flex-1">
                  {!message.isRead && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                  )}
                  <p className={`${!message.isRead ? 'font-medium' : ''} line-clamp-1`}>{message.subject}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                  {message.time}
                </span>
              </div>
              <div className="flex items-center gap-2 mb-2">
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
              <p className="text-sm text-muted-foreground line-clamp-2">{message.preview}</p>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-border">
          <button className="w-full px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
            View All Messages
          </button>
        </div>
      </div>
    </>
  );
}
