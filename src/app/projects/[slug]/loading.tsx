export default function ProjectDetailLoading() {
  return (
    <div className="min-h-screen bg-[#060913] light:bg-[#F5F0E6] pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="h-5 w-40 rounded bg-white/10 light:bg-[#89958B]/25" />
          <div className="h-4 w-32 rounded bg-white/5 light:bg-[#89958B]/20" />
        </div>
        <div className="space-y-4">
          <div className="h-12 w-3/4 max-w-xl rounded-xl bg-white/10 light:bg-[#89958B]/25" />
          <div className="h-6 w-full max-w-2xl rounded-lg bg-white/5 light:bg-[#89958B]/15" />
        </div>
        <div className="h-16 rounded-2xl bg-white/[0.03] light:bg-[#FAF7F2] border border-white/10 light:border-[#89958B]/30" />
        <div className="h-[380px] rounded-3xl bg-white/[0.03] light:bg-[#FAF7F2] border border-white/10 light:border-[#89958B]/30" />
      </div>
    </div>
  );
}
