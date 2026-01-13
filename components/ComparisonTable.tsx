
import React from 'react';
import { Vendor } from '../types';

interface ComparisonTableProps {
  vendors: Vendor[];
  selectedVendorId: string | null;
  onSelect: (vendorId: string) => void;
}

const ComparisonTable: React.FC<ComparisonTableProps> = ({ vendors, selectedVendorId, onSelect }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left font-semibold text-gray-900">Select Preferred</th>
            <th className="px-6 py-4 text-left font-semibold text-gray-900">Supplier Name</th>
            <th className="px-6 py-4 text-center font-semibold text-gray-900">MOQ</th>
            <th className="px-6 py-4 text-center font-semibold text-gray-900">Unit Price</th>
            <th className="px-6 py-4 text-center font-semibold text-gray-900">Shipping</th>
            <th className="px-6 py-4 text-center font-semibold text-gray-900">Total Cost</th>
            <th className="px-6 py-4 text-center font-semibold text-gray-900">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {vendors.map((vendor) => {
            const isSelected = selectedVendorId === vendor.id;
            return (
              <tr 
                key={vendor.id} 
                onClick={() => onSelect(vendor.id)}
                className={`cursor-pointer transition-colors ${isSelected ? 'bg-indigo-50 hover:bg-indigo-100' : 'hover:bg-gray-50'}`}
              >
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <input
                    type="radio"
                    name="preferred-vendor"
                    checked={isSelected}
                    onChange={() => onSelect(vendor.id)}
                    className="w-5 h-5 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                  />
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">{vendor.name}</td>
                <td className="px-6 py-4 text-center text-gray-600">{vendor.moq}</td>
                <td className="px-6 py-4 text-center text-gray-600 font-mono">
                  ${vendor.unitPrice.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-center text-gray-600">
                  {typeof vendor.shippingFees === 'number' ? `$${vendor.shippingFees.toFixed(2)}` : vendor.shippingFees}
                </td>
                <td className="px-6 py-4 text-center font-bold text-indigo-700">
                  ${vendor.totalCost.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    vendor.status === 'Preferred' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {vendor.status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ComparisonTable;
