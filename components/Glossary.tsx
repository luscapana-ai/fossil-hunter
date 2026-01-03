import React, { useState, useMemo } from 'react';
import { GLOSSARY_DATA } from '../constants';
import { Search } from 'lucide-react';

export const Glossary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(GLOSSARY_DATA.map(item => item.category)))];

  const filteredData = useMemo(() => {
    return GLOSSARY_DATA.filter(item => {
      const matchesSearch = item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [searchTerm, selectedCategory]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-serif font-bold text-stone-800">Paleontology Glossary</h2>
        <p className="text-stone-600">A comprehensive A-Z guide to common fossil hunting terms.</p>
      </div>

      <div className="sticky top-20 z-10 bg-stone-50/95 backdrop-blur-sm py-4 border-b border-stone-200">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search terms..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div key={item.term} className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-stone-800">{item.term}</h3>
                <span className="text-xs font-semibold px-2 py-1 bg-stone-100 text-stone-500 rounded uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
              <p className="text-stone-600 leading-relaxed">{item.definition}</p>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-stone-500">
            No terms found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};