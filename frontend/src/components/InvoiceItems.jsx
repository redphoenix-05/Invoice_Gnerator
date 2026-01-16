import { useState } from 'react';

function InvoiceItems({ items, setItems }) {
  // Add new item
  const addItem = () => {
    const newId = items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
    setItems([...items, { id: newId, description: '', quantity: 1, unitPrice: 0 }]);
  };

  // Remove item
  const removeItem = (id) => {
    if (items.length === 1) {
      alert('You must have at least one item');
      return;
    }
    setItems(items.filter(item => item.id !== id));
  };

  // Update item
  const updateItem = (id, field, value) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  // Calculate line total
  const calculateLineTotal = (quantity, unitPrice) => {
    return quantity * unitPrice;
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
      maximumFractionDigits: 0
    }).format(amount) + ' BDT';
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Items List */}
      {items.map((item, index) => (
        <div key={item.id} className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-white hover:shadow-md transition duration-200">
          <div className="flex justify-between items-start mb-2 sm:mb-3">
            <span className="text-xs sm:text-sm font-semibold text-gray-600">Item #{index + 1}</span>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:text-red-700 text-xs sm:text-sm font-medium min-h-[44px] px-2"
              >
                ✕ Remove
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4">
            {/* Description */}
            <div className="lg:col-span-5">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={item.description}
                onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                placeholder="Service or product description"
              />
            </div>

            {/* Quantity and Unit Price - side by side on mobile */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              {/* Quantity */}
              <div className="lg:col-span-2">
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                  Quantity
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 1)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                />
              </div>

              {/* Unit Price */}
              <div className="lg:col-span-2">
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                  Unit Price
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={item.unitPrice === 0 ? '' : item.unitPrice}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === '' || /^\d*\.?\d*$/.test(value)) {
                      updateItem(item.id, 'unitPrice', value === '' ? 0 : parseFloat(value));
                    }
                  }}
                  onFocus={(e) => {
                    if (item.unitPrice === 0) {
                      e.target.value = '';
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Line Total */}
            <div className="lg:col-span-3">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                Line Total
              </label>
              <div className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg font-semibold text-blue-600 text-sm sm:text-base">
                {formatCurrency(calculateLineTotal(item.quantity, item.unitPrice))}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Add Item Button */}
      <button
        type="button"
        onClick={addItem}
        className="w-full py-2.5 sm:py-3 min-h-[44px] border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-500 transition duration-200 font-medium text-sm sm:text-base"
      >
        + Add Item
      </button>
    </div>
  );
}

export default InvoiceItems;
