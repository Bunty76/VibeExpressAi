"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Ghost, Sparkles, BookOpen, Copy, Check, RotateCcw, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const MODES = [
  { id: "genz", label: "Gen Z Mode", icon: Ghost, color: "from-purple-500 to-pink-500", desc: "Translate to internet slang" },
  { id: "roast", label: "Roast Mode", icon: Flame, color: "from-orange-500 to-red-500", desc: "Get playfully roasted" },
  { id: "emoji", label: "Emoji Magic", icon: Sparkles, color: "from-yellow-400 to-orange-500", desc: "Enhance with emojis" },
  { id: "decode", label: "Decoder", icon: BookOpen, color: "from-blue-400 to-cyan-500", desc: "Explain slang & abbreviations" },
];

export function Transformer() {
  const [activeMode, setActiveMode] = useState(MODES[0].id);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [emojiIntensity, setEmojiIntensity] = useState(5);
  const [isCopied, setIsCopied] = useState(false);

  const handleTransform = async () => {
    if (!input) return;
    setIsGenerating(true);
    
    try {
      const res = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, mode: activeMode, intensity: emojiIntensity })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to transform vibe");
      }
      setOutput(data.result);
    } catch (error: any) {
      console.error(error);
      setOutput(`Error: ${error.message || "An error occurred"}. Try again! 💀`);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* LEFT: Input & Controls */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-panel rounded-2xl p-6 flex flex-col gap-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
        
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Select Vibe</h3>
          <div className="grid grid-cols-2 gap-3">
            {MODES.map((mode) => {
              const isActive = activeMode === mode.id;
              const Icon = mode.icon;
              return (
                <button
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-300 relative overflow-hidden",
                    isActive 
                      ? "border-transparent bg-white/10" 
                      : "border-white/5 bg-transparent hover:bg-white/5"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-mode"
                      className={`absolute inset-0 bg-gradient-to-br opacity-20 ${mode.color}`}
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  {isActive && (
                    <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${mode.color}`} />
                  )}
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <Icon className={cn("w-6 h-6", isActive ? "text-white" : "text-zinc-400")} />
                    <span className={cn("text-sm font-medium", isActive ? "text-white" : "text-zinc-400")}>
                      {mode.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {activeMode === "emoji" && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex flex-col gap-2"
          >
            <div className="flex justify-between text-sm text-zinc-400">
              <span>Low</span>
              <span className="text-white font-medium">Intensity: {emojiIntensity}/10</span>
              <span>Max</span>
            </div>
            <input 
              type="range" 
              min="1" max="10" 
              value={emojiIntensity}
              onChange={(e) => setEmojiIntensity(parseInt(e.target.value))}
              className="w-full accent-yellow-400"
            />
          </motion.div>
        )}

        <div className="flex flex-col gap-2 z-10">
          <label className="text-sm font-medium text-zinc-400">Your Message</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your boring message here..."
            className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
          />
        </div>

        <button
          onClick={handleTransform}
          disabled={!input || isGenerating}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(59,130,246,0.3)] z-10"
        >
          {isGenerating ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <Sparkles className="w-5 h-5" />
            </motion.div>
          ) : (
            <>
              Transform Vibe <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </motion.div>

      {/* RIGHT: Output */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-panel rounded-2xl p-6 flex flex-col relative overflow-hidden"
      >
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
        
        <div className="flex items-center justify-between mb-4 z-10">
          <h3 className="text-lg font-semibold text-white">Transformed Result</h3>
          {output && (
            <div className="flex gap-2">
              <button 
                onClick={handleTransform}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white"
                title="Regenerate"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button 
                onClick={copyToClipboard}
                className={cn(
                  "flex items-center gap-2 p-2 rounded-lg transition-colors text-sm font-medium",
                  isCopied 
                    ? "bg-green-500/20 text-green-400" 
                    : "hover:bg-white/10 text-zinc-400 hover:text-white"
                )}
                title={isCopied ? "Copied!" : "Copy"}
              >
                {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {isCopied && <span>Copied!</span>}
              </button>
            </div>
          )}
        </div>

        <div className="flex-1 bg-black/40 border border-white/10 rounded-xl p-6 text-white overflow-y-auto relative z-10 min-h-[250px] flex items-start justify-center">
          <AnimatePresence mode="wait">
            {output ? (
              <motion.div
                key="output"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full text-lg leading-relaxed whitespace-pre-wrap"
              >
                {output}
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-zinc-600 flex flex-col items-center justify-center h-full text-center gap-3 mt-10"
              >
                <Ghost className="w-12 h-12 opacity-20" />
                <p>Waiting for your vibe check... ✨</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
