
import React from 'react';
import { ProductItem, UserSelection } from '../types';
import ComparisonTable from './ComparisonTable';

interface SlideViewProps {
  item: ProductItem;
  selection: UserSelection;
  onUpdateSelection: (update: Partial<UserSelection>) => void;
}

const SlideView: React.FC<SlideViewProps> = ({ item, selection, onUpdateSelection }) => {
  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{item.category}</span>
          <h2 className="text-3xl font-extrabold text-gray-900">{item.name}</h2>
        </div>
        <div className="flex gap-2">
          {item.artworkUrls.map((url, i) => (
            <img 
              key={i} 
              src={url} 
              alt="Artwork" 
              className="w-16 h-16 object-cover rounded-lg border border-gray-200 shadow-sm"
            />
          ))}
        </div>
      </div>

      <div className="flex-grow">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Quotes Comparison</h3>
        <ComparisonTable 
          vendors={item.vendors} 
          selectedVendorId={selection.preferredVendorId}
          onSelect={(id) => onUpdateSelection({ preferredVendorId: id })}
        />
      </div>

      <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100 shadow-sm">
        <label htmlFor="comments" className="block text-sm font-bold text-amber-900/70 mb-2 uppercase tracking-wide">
          CEO Comments & Feedback
        </label>
        <textarea
          id="comments"
          rows={3}
          placeholder="Add your notes about this selection here..."
          value={selection.comment}
          onChange={(e) => onUpdateSelection({ comment: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm text-gray-800 text-sm placeholder:text-amber-300"
        />
      </div>
    </div>
  );
};

export default SlideView;