import React from 'react';
import { ExternalLink, Heart, Activity } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 py-8 px-4 sm:px-6 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        {/* Brand & Mission */}
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-indigo-500" />
          <span className="font-semibold text-slate-700 dark:text-slate-300">Page Pulse</span>
          <span>— Production Web Auditor Engine</span>
        </div>

        {/* REQUIRED LIVE BUILD REQUIREMENT */}
        <div className="flex items-center space-x-1.5 font-medium">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200/60 dark:border-indigo-800/60 transition-all shadow-2xs hover:shadow-xs group"
          >
            <span>Built for Digital Heroes Training Task</span>
            <ExternalLink className="w-3.5 h-3.5 text-indigo-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Copyright */}
        <div className="flex items-center space-x-1 text-slate-400 dark:text-slate-500">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>for Internship Qualification</span>
        </div>
      </div>
    </footer>
  );
};
