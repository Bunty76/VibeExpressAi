"use client";

import { motion } from "framer-motion";
import { Sparkles, MessageSquare } from "lucide-react";

export function Navbar() {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 px-6 py-4"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-primary p-2 rounded-xl">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Vibe<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Express</span>.ai
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">How it works</a>
          <a href="#" className="hover:text-white transition-colors">API</a>
        </nav>
        
        <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-2">
          <MessageSquare className="w-4 h-4" />
          Try Now
        </button>
      </div>
    </motion.header>
  );
}
