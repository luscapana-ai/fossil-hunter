import React from 'react';
import { TOOLS_DATA } from '../constants';
import { CheckCircle2 } from 'lucide-react';

export const Tools: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-serif font-bold text-stone-800">Essential Equipment</h2>
        <p className="mt-4 text-stone-600">The right gear makes the difference between a successful hunt and a frustrating day.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOOLS_DATA.map((tool) => (
          <div key={tool.name} className="group bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden hover:shadow-lg transition-all duration-300">
            <div className="h-2 bg-amber-500 w-0 group-hover:w-full transition-all duration-500"></div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-stone-100 text-stone-700 rounded-lg group-hover:bg-amber-100 group-hover:text-amber-700 transition-colors">
                  {tool.icon}
                </div>
                {tool.essential && (
                  <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-100">
                    <CheckCircle2 className="w-3 h-3" />
                    ESSENTIAL
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-stone-800 mb-2">{tool.name}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{tool.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};