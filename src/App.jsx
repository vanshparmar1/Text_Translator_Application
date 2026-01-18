import React from 'react';
import Translator from './components/Translator';
import { Languages } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center mb-12 space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-blue-500/10 rounded-2xl mb-4 ring-1 ring-blue-500/20">
          <Languages className="w-8 h-8 text-blue-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight">
          Global Text Translator
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Break language barriers with our premium translation tool.
          Powered by advanced AI for accurate and natural translations.
        </p>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full">
        <Translator />
      </div>

      {/* Footer */}
      <footer className="mt-auto pt-12 text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Translator App. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
}

export default App;
