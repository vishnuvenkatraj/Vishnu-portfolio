export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="w-10 h-10 rounded-full border-2 border-cyan-500/30 light:border-[#702B40]/30 border-t-cyan-400 light:border-t-[#702B40] animate-spin" />
        <p className="text-xs font-mono uppercase tracking-widest text-slate-400 light:text-[#5C6764]">
          Loading Portfolio...
        </p>
      </div>
    </div>
  );
}
