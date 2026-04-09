export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-80">
      <div className="absolute left-1/2 top-[-7rem] h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-cyan-400/18 blur-3xl" />
      <div className="absolute bottom-12 left-[-3rem] h-[22rem] w-[22rem] rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="absolute right-[-2rem] top-72 h-[28rem] w-[28rem] rounded-full bg-blue-500/12 blur-3xl" />
    </div>
  );
}