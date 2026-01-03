import React, { useState } from 'react';
import { View } from './types';
import { Glossary } from './components/Glossary';
import { History } from './components/History';
import { Tools } from './components/Tools';
import { FossilIdentifier } from './components/FossilIdentifier';
import { Bone, BookOpen, Clock, Hammer, ScanSearch, Github } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  const renderContent = () => {
    switch (currentView) {
      case View.GLOSSARY: return <Glossary />;
      case View.HISTORY: return <History />;
      case View.TOOLS: return <Tools />;
      case View.IDENTIFIER: return <FossilIdentifier />;
      case View.HOME:
      default:
        return (
          <div className="space-y-12 animate-in fade-in duration-500">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden bg-stone-900 text-white shadow-2xl">
              <div className="absolute inset-0 opacity-40">
                <img 
                  src="https://picsum.photos/1200/600?grayscale&blur=2" 
                  alt="Fossil Background" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 px-6 py-20 md:py-32 text-center max-w-4xl mx-auto">
                <Bone className="w-16 h-16 text-amber-500 mx-auto mb-6 animate-bounce" />
                <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 tracking-tight">
                  Unearth the <span className="text-amber-500">Past</span>
                </h1>
                <p className="text-lg md:text-xl text-stone-200 mb-8 leading-relaxed max-w-2xl mx-auto">
                  Your ultimate companion for fossil hunting. Identify finds with AI, explore the glossary, and learn the history of our planet.
                </p>
                <button 
                  onClick={() => setCurrentView(View.IDENTIFIER)}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg flex items-center gap-2 mx-auto"
                >
                  <ScanSearch className="w-5 h-5" />
                  Identify a Fossil
                </button>
              </div>
            </div>

            {/* Feature Grid */}
            <div className="grid md:grid-cols-3 gap-8 px-4">
              <div 
                onClick={() => setCurrentView(View.GLOSSARY)}
                className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-100 transition-colors">
                  <BookOpen className="w-6 h-6 text-stone-600 group-hover:text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-2">A-Z Glossary</h3>
                <p className="text-stone-600">Master the terminology of paleontology with our comprehensive dictionary.</p>
              </div>

              <div 
                onClick={() => setCurrentView(View.HISTORY)}
                className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-100 transition-colors">
                  <Clock className="w-6 h-6 text-stone-600 group-hover:text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-2">History & Timeline</h3>
                <p className="text-stone-600">Travel through time and discover the major milestones in fossil discovery.</p>
              </div>

              <div 
                onClick={() => setCurrentView(View.TOOLS)}
                className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-100 transition-colors">
                  <Hammer className="w-6 h-6 text-stone-600 group-hover:text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-2">Tools & Gear</h3>
                <p className="text-stone-600">Equip yourself properly. A guide to the essential tools for safe extraction.</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setCurrentView(View.HOME)}>
              <Bone className="h-8 w-8 text-amber-600 mr-2" />
              <span className="text-xl font-serif font-bold text-stone-900 tracking-tight">Fossil Hunter</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-1">
              {[
                { id: View.HOME, label: 'Home' },
                { id: View.IDENTIFIER, label: 'Fossil ID' },
                { id: View.GLOSSARY, label: 'Glossary' },
                { id: View.HISTORY, label: 'History' },
                { id: View.TOOLS, label: 'Tools' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentView === item.id
                      ? 'bg-stone-100 text-amber-700'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button (simplified for this demo) */}
            <div className="md:hidden flex items-center">
              <button 
                className="p-2 rounded-md text-stone-400 hover:text-stone-500 hover:bg-stone-100 focus:outline-none"
                onClick={() => setCurrentView(currentView === View.HOME ? View.IDENTIFIER : View.HOME)} // Simple toggle for demo
              >
                <ScanSearch className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Mobile Navigation Bar (Bottom) */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-stone-200 z-50 flex justify-around p-2 pb-4">
         <button onClick={() => setCurrentView(View.HOME)} className={`p-2 flex flex-col items-center ${currentView === View.HOME ? 'text-amber-600' : 'text-stone-400'}`}>
           <Bone className="w-6 h-6" /><span className="text-[10px]">Home</span>
         </button>
         <button onClick={() => setCurrentView(View.IDENTIFIER)} className={`p-2 flex flex-col items-center ${currentView === View.IDENTIFIER ? 'text-amber-600' : 'text-stone-400'}`}>
           <ScanSearch className="w-6 h-6" /><span className="text-[10px]">ID</span>
         </button>
         <button onClick={() => setCurrentView(View.GLOSSARY)} className={`p-2 flex flex-col items-center ${currentView === View.GLOSSARY ? 'text-amber-600' : 'text-stone-400'}`}>
           <BookOpen className="w-6 h-6" /><span className="text-[10px]">Terms</span>
         </button>
         <button onClick={() => setCurrentView(View.TOOLS)} className={`p-2 flex flex-col items-center ${currentView === View.TOOLS ? 'text-amber-600' : 'text-stone-400'}`}>
           <Hammer className="w-6 h-6" /><span className="text-[10px]">Tools</span>
         </button>
      </div>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16 md:mb-0">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="font-serif font-bold text-stone-200 text-lg">Fossil Hunter</span>
            <p className="text-sm mt-1">Exploring earth's history, one stone at a time.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-amber-500 transition-colors flex items-center gap-2">
              <Github className="w-4 h-4" /> Source
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;