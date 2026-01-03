import React from 'react';
import { HISTORY_DATA } from '../constants';
import { Clock } from 'lucide-react';

export const History: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-serif font-bold text-stone-800 flex items-center justify-center gap-3">
          <Clock className="w-8 h-8 text-amber-600" />
          Timeline of Discovery
        </h2>
        <p className="mt-4 text-stone-600">The major milestones in our understanding of prehistoric life.</p>
      </div>

      <div className="relative border-l-4 border-amber-200 ml-3 md:ml-6 space-y-12 pb-12">
        {HISTORY_DATA.map((event, index) => (
          <div key={index} className="relative pl-8 md:pl-12">
            {/* Dot on the timeline */}
            <div className="absolute -left-[10px] top-1 h-5 w-5 rounded-full bg-amber-600 border-4 border-stone-50" />
            
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-2">
              <span className="text-2xl font-bold text-amber-700 font-serif">{event.year}</span>
              <h3 className="text-xl font-bold text-stone-800">{event.title}</h3>
            </div>
            
            <div className="bg-white p-5 rounded-lg border-l-4 border-stone-200 shadow-sm hover:border-amber-400 transition-colors">
              <p className="text-stone-700 leading-relaxed">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};