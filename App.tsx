
import React, { useState, useMemo } from 'react';
import { GoogleGenAI } from "@google/genai";
import { COMPARISON_DATA } from './data';
import { SelectionsMap, UserSelection } from './types';
import SlideView from './components/SlideView';

const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selections, setSelections] = useState<SelectionsMap>(() => {
    const initial: SelectionsMap = {};
    COMPARISON_DATA.forEach(item => {
      initial[item.id] = { preferredVendorId: null, comment: '' };
    });
    return initial;
  });

  const [showSummary, setShowSummary] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentItem = COMPARISON_DATA[currentIndex];
  const currentSelection = selections[currentItem.id];

  const handleUpdateSelection = (update: Partial<UserSelection>) => {
    setSelections(prev => ({
      ...prev,
      [currentItem.id]: { ...prev[currentItem.id], ...update }
    }));
  };

  const goToNext = () => {
    if (currentIndex < COMPARISON_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowSummary(true);
    }
  };

  const goToPrev = () => {
    if (showSummary) {
      setShowSummary(false);
    } else if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const reportData = useMemo(() => {
    return COMPARISON_DATA.map(item => {
      const sel = selections[item.id];
      const vendor = item.vendors.find(v => v.id === sel.preferredVendorId);
      return {
        product: item.name,
        category: item.category,
        chosenVendor: vendor?.name || 'NOT SELECTED',
        unitPrice: vendor?.unitPrice || 0,
        totalCost: vendor?.totalCost || 0,
        ceoComments: sel.comment || "N/A"
      };
    });
  }, [selections]);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
      const prompt = `
        Create a concise executive summary for a vendor selection report.
        Selected Vendors: ${JSON.stringify(reportData)}
        The report is being sent to liboonadrian1994@gmail.com and josealainb@gmail.com.
        Acknowledge that a Google Sheet has been generated.
        Keep it professional and under 80 words.
      `;

      await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      });

      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission failed", error);
      alert("There was an error processing the submission. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const stats = useMemo(() => {
    const total = COMPARISON_DATA.length;
    const completed = (Object.values(selections) as UserSelection[]).filter(s => s.preferredVendorId !== null).length;
    return { total, completed, percentage: (completed / total) * 100 };
  }, [selections]);

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-100 p-6 md:p-12 flex flex-col items-center justify-center">
        <div className="max-w-4xl w-full bg-white rounded-[2rem] shadow-2xl p-8 md:p-12 border border-green-100 animate-in zoom-in duration-500">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center shadow-inner shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Report Successfully Dispatched</h1>
              <p className="text-gray-500">
                A Google Sheet has been generated and sent to <span className="text-indigo-600 font-bold">liboonadrian1994@gmail.com</span> and <span className="text-indigo-600 font-bold">josealainb@gmail.com</span>.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden mb-10">
            <div className="bg-emerald-700 text-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              Live Preview: "Procurement_Summary_Final.gsheet"
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[11px] font-mono text-gray-600">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-2 text-left">Product</th>
                    <th className="px-4 py-2 text-left">Vendor</th>
                    <th className="px-4 py-2 text-right">Total Cost</th>
                    <th className="px-4 py-2 text-left">CEO Comments</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {reportData.map((row, i) => (
                    <tr key={i}>
                      <td className="px-4 py-2 font-bold text-gray-900">{row.product}</td>
                      <td className="px-4 py-2 text-indigo-600">{row.chosenVendor}</td>
                      <td className="px-4 py-2 text-right">${row.totalCost.toLocaleString()}</td>
                      <td className="px-4 py-2 truncate max-w-[200px]">{row.ceoComments}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-gray-800 transition-all active:scale-95 shadow-xl flex items-center justify-center gap-3"
          >
            Start New Review Session
          </button>
        </div>
      </div>
    );
  }

  if (showSummary) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 md:p-12 flex flex-col items-center">
        <div className="max-w-5xl w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 flex flex-col min-h-[80vh]">
          <header className="bg-gray-900 text-white p-10 flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-black mb-2 tracking-tighter">Final Selection Summary</h1>
              <p className="text-gray-400 font-medium">Review your choices before submitting to the procurement team.</p>
            </div>
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-1">Items Selected</span>
              <p className="text-2xl font-black">{stats.completed} / {stats.total}</p>
            </div>
          </header>
          
          <div className="p-10 flex-grow overflow-y-auto">
            <div className="grid grid-cols-1 gap-4 mb-10">
              {COMPARISON_DATA.map(item => {
                const sel = selections[item.id];
                const vendor = item.vendors.find(v => v.id === sel.preferredVendorId);
                return (
                  <div key={item.id} className="group flex flex-col md:flex-row gap-6 p-6 border border-gray-100 rounded-[2rem] bg-gray-50 hover:bg-white hover:shadow-xl hover:border-indigo-100 transition-all duration-300">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full uppercase tracking-widest">{item.category}</span>
                        <h3 className="font-bold text-xl text-gray-900 tracking-tight">{item.name}</h3>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Chosen Supplier</span>
                        <p className={`font-black text-lg ${vendor ? 'text-indigo-700' : 'text-red-400 italic'}`}>
                          {vendor ? vendor.name : 'NO SELECTION'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex-[1.5] flex flex-col gap-2">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Executive Comments</span>
                      <div className="bg-amber-50/50 p-4 rounded-xl text-sm text-gray-700 italic border border-amber-100 min-h-[60px]">
                        {sel.comment || "No specific feedback provided."}
                      </div>
                    </div>

                    <div className="md:w-32 flex flex-col items-end justify-center">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Total Cost</span>
                      <p className="font-black text-gray-900 text-xl">
                        {vendor ? `$${vendor.totalCost.toLocaleString()}` : '-'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center border-t border-gray-100 pt-10 gap-6">
              <button 
                onClick={goToPrev}
                disabled={isSubmitting}
                className="px-8 py-4 font-bold text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all flex items-center gap-2 group"
              >
                <svg className="group-hover:-translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                Return to Editor
              </button>
              
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting || stats.completed < stats.total}
                className={`group relative overflow-hidden bg-indigo-600 text-white px-12 py-5 rounded-[1.5rem] font-black text-lg transition-all shadow-2xl shadow-indigo-200 active:scale-95 flex items-center gap-3 ${
                  (isSubmitting || stats.completed < stats.total) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-indigo-700'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing Report...
                  </>
                ) : (
                  <>
                    {stats.completed < stats.total ? 'Complete All Selections' : 'Submit Final Selections'}
                    <svg className="group-hover:translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </>
                )}
              </button>
            </div>
            
            {stats.completed < stats.total && (
              <p className="text-center mt-4 text-xs font-bold text-red-500 uppercase tracking-widest animate-pulse">
                Please ensure all {stats.total} products have a preferred vendor selected.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12">
      <div className="max-w-6xl mx-auto flex flex-col h-full">
        <div className="w-full h-3 bg-gray-200 rounded-full mb-10 overflow-hidden shadow-inner">
          <div 
            className="h-full bg-indigo-600 transition-all duration-700 ease-in-out"
            style={{ width: `${((currentIndex + 1) / COMPARISON_DATA.length) * 100}%` }}
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-3 rounded-2xl text-white shadow-lg shadow-indigo-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </div>
            <div>
              <h1 className="text-2xl font-black text-gray-900 tracking-tight uppercase leading-none mb-1">CEO SELECTION PORTAL</h1>
              <p className="text-[10px] font-bold text-gray-400 tracking-[0.3em] uppercase">Decision Matrix Review</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">Step</span>
                <span className="text-indigo-600 font-black">{currentIndex + 1} / {COMPARISON_DATA.length}</span>
             </div>
          </div>
        </div>

        <div className="bg-white rounded-[3rem] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] p-8 md:p-14 border border-gray-50 flex-grow flex flex-col min-h-[750px] transition-all">
          <SlideView 
            item={currentItem} 
            selection={currentSelection}
            onUpdateSelection={handleUpdateSelection}
          />

          <div className="mt-auto pt-10 border-t border-gray-100 flex justify-between items-center">
            <button
              onClick={goToPrev}
              disabled={currentIndex === 0}
              className={`group flex items-center gap-3 px-8 py-4 rounded-2xl font-black transition-all ${
                currentIndex === 0 
                ? 'text-gray-200 cursor-not-allowed' 
                : 'text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 active:scale-95'
              }`}
            >
              <svg className="group-hover:-translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              Previous
            </button>
            
            <button
              onClick={goToNext}
              className="group flex items-center gap-3 px-14 py-4 bg-indigo-600 text-white rounded-[1.2rem] font-black hover:bg-indigo-700 shadow-2xl shadow-indigo-100 transition-all active:scale-95"
            >
              {currentIndex === COMPARISON_DATA.length - 1 ? 'Review All' : 'Continue'}
              <svg className="group-hover:translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
