import { useState } from 'react';

interface NewJobOrderFormProps {
  onClose: () => void;
  onSubmit: (formData: JobOrderFormData) => void;
}

export interface JobOrderFormData {
  projectDept: string;
  location: string;
  dateRequested: string;
  dateRequired: string;
  itemCode: string;
  itemDescription: string;
  unitOfMeasurement: string;
  purposePayItem: string;
  quantity: string;
}

export function NewJobOrderForm({ onClose, onSubmit }: NewJobOrderFormProps) {
  const [formData, setFormData] = useState<JobOrderFormData>({
    projectDept: '',
    location: '',
    dateRequested: new Date().toISOString().split('T')[0],
    dateRequired: '',
    itemCode: '',
    itemDescription: '',
    unitOfMeasurement: '',
    purposePayItem: '',
    quantity: ''
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);
  };

  const handleConfirmSubmit = () => {
    onSubmit(formData);
    onClose();
  };

  const handleChange = (field: keyof JobOrderFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (showConfirmation) {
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
                <h2>Confirm Job Order</h2>
                <p className="text-sm text-muted-foreground mt-1">Please review the information before submitting</p>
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
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex gap-3">
                  <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h3 className="text-blue-900 mb-1">Review Your Information</h3>
                    <p className="text-sm text-blue-700">Please verify that all the information below is correct before submitting your job order.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Project/Department</p>
                    <p className="font-medium">{formData.projectDept}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Location</p>
                    <p className="font-medium">{formData.location}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Date Requested</p>
                    <p className="font-medium">{formatDate(formData.dateRequested)}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Date Required</p>
                    <p className="font-medium">{formatDate(formData.dateRequired)}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Item Code</p>
                    <p className="font-medium">{formData.itemCode}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Unit of Measurement</p>
                    <p className="font-medium">{formData.unitOfMeasurement}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Quantity</p>
                    <p className="font-medium">{formData.quantity}</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Item Description</p>
                  <p className="font-medium whitespace-pre-wrap">{formData.itemDescription}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Purpose/Pay Item</p>
                  <p className="font-medium whitespace-pre-wrap">{formData.purposePayItem}</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setShowConfirmation(false)}
                  className="px-6 py-2 border border-border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Go Back to Edit
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSubmit}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Confirm & Submit Job Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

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
              <h2>New Job Order</h2>
              <p className="text-sm text-muted-foreground mt-1">Fill in the details below to create a new job order</p>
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

          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="projectDept" className="block mb-2">
                  Project/Department <span className="text-red-500">*</span>
                </label>
                <input
                  id="projectDept"
                  type="text"
                  value={formData.projectDept}
                  onChange={(e) => handleChange('projectDept', e.target.value)}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter project or department"
                  required
                />
              </div>

              <div>
                <label htmlFor="location" className="block mb-2">
                  Location <span className="text-red-500">*</span>
                </label>
                <input
                  id="location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter location"
                  required
                />
              </div>

              <div>
                <label htmlFor="dateRequested" className="block mb-2">
                  Date Requested <span className="text-red-500">*</span>
                </label>
                <input
                  id="dateRequested"
                  type="date"
                  value={formData.dateRequested}
                  onChange={(e) => handleChange('dateRequested', e.target.value)}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="dateRequired" className="block mb-2">
                  Date Required <span className="text-red-500">*</span>
                </label>
                <input
                  id="dateRequired"
                  type="date"
                  value={formData.dateRequired}
                  onChange={(e) => handleChange('dateRequired', e.target.value)}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="itemCode" className="block mb-2">
                  Item Code <span className="text-red-500">*</span>
                </label>
                <input
                  id="itemCode"
                  type="text"
                  value={formData.itemCode}
                  onChange={(e) => handleChange('itemCode', e.target.value)}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter item code"
                  required
                />
              </div>

              <div>
                <label htmlFor="unitOfMeasurement" className="block mb-2">
                  U/M (Unit of Measurement) <span className="text-red-500">*</span>
                </label>
                <select
                  id="unitOfMeasurement"
                  value={formData.unitOfMeasurement}
                  onChange={(e) => handleChange('unitOfMeasurement', e.target.value)}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select unit</option>
                  <option value="PC">PC - Piece</option>
                  <option value="SET">SET - Set</option>
                  <option value="L">L - Liter</option>
                  <option value="GAL">GAL - Gallon</option>
                  <option value="KG">KG - Kilogram</option>
                  <option value="M">M - Meter</option>
                  <option value="BOX">BOX - Box</option>
                  <option value="UNIT">UNIT - Unit</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="itemDescription" className="block mb-2">
                  Item Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="itemDescription"
                  value={formData.itemDescription}
                  onChange={(e) => handleChange('itemDescription', e.target.value)}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                  placeholder="Enter detailed item description"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="purposePayItem" className="block mb-2">
                  Purpose/Pay Item <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="purposePayItem"
                  value={formData.purposePayItem}
                  onChange={(e) => handleChange('purposePayItem', e.target.value)}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px]"
                  placeholder="Enter purpose or pay item details"
                  required
                />
              </div>

              <div>
                <label htmlFor="quantity" className="block mb-2">
                  Quantity (QTY) <span className="text-red-500">*</span>
                </label>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  value={formData.quantity}
                  onChange={(e) => handleChange('quantity', e.target.value)}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter quantity"
                  required
                />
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
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Continue to Review
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
