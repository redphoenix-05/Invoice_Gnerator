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
    <div className="space-y-4">
      {/* Items List */}
      {items.map((item, index) => (
        <div key={item.id} className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-md transition duration-200">
          <div className="flex justify-between items-start mb-3">
            <span className="text-sm font-semibold text-gray-600">Item #{index + 1}</span>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:text-red-700 text-sm font-medium"
              >
                ✕ Remove
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Description */}
            <div className="md:col-span-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={item.description}
                onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Service or product description"
              />
            </div>

            {/* Quantity */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                step="1"
                value={item.quantity}
                onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Unit Price */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0.00"
              />
            </div>

            {/* Line Total */}
            <div className="md:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Line Total
              </label>
              <div className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg font-semibold text-blue-600">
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
        className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-500 transition duration-200 font-medium"
      >
        + Add Item
      </button>
    </div>
  );
}

export default InvoiceItems;
