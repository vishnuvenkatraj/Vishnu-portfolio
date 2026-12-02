export default function ResumeLoading() {
  return (
    <div className="min-h-screen bg-[#030712] light:bg-[#F5F0E6] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
        <div className="h-14 rounded-2xl bg-white/[0.04] light:bg-[#FAF7F2] border border-white/10 light:border-[#89958B]/30" />
        <div className="h-[680px] rounded-2xl bg-white/[0.03] light:bg-[#FAF7F2] border border-white/10 light:border-[#89958B]/30 p-8 space-y-6">
          <div className="h-8 w-64 rounded-lg bg-white/10 light:bg-[#89958B]/20" />
          <div className="h-4 w-96 max-w-full rounded bg-white/5 light:bg-[#89958B]/15" />
          <div className="space-y-3 pt-4">
            <div className="h-4 w-full rounded bg-white/5 light:bg-[#89958B]/15" />
            <div className="h-4 w-5/6 rounded bg-white/5 light:bg-[#89958B]/15" />
            <div className="h-4 w-4/6 rounded bg-white/5 light:bg-[#89958B]/15" />
          </div>
        </div>
      </div>
    </div>
  );
}
