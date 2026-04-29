import { Navbar } from "@/components/ui/Navbar";
import { Transformer } from "@/components/Transformer";

export default function Home() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 relative flex flex-col items-center justify-center">
      <Navbar />
      
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mt-10 mb-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
          <span className="text-xs font-medium text-zinc-300">Powered by AI Magic</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Express Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">True Vibe</span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Translate boring texts into Gen Z slang, get playfully roasted, or perfectly enhance your messages with emojis. 💀🔥✨
        </p>
      </div>

      {/* Main Interactive Tool */}
      <Transformer />
      
      {/* Footer minimal */}
      <div className="mt-20 text-center text-sm text-zinc-600 z-10">
        Built with Next.js & Framer Motion. Gen Z Approved fr fr.
      </div>
    </div>
  );
}
