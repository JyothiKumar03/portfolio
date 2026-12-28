const PETALS = [
  { left: "52%", top: "24%", delay: "0s", time: "13s" }, { left: "61%", top: "38%", delay: "-5s", time: "15s" },
  { left: "68%", top: "30%", delay: "-9s", time: "12s" }, { left: "74%", top: "42%", delay: "-2s", time: "16s" },
  { left: "80%", top: "26%", delay: "-7s", time: "14s" }, { left: "88%", top: "40%", delay: "-11s", time: "13s" },
  { left: "57%", top: "18%", delay: "-12s", time: "17s" },
]

/** Blossom drifting down from the painted tree. */
export const Petals = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-lg:hidden motion-reduce:hidden">
    {PETALS.map(({ left, top, delay, time }) => (
      <span key={left} className="absolute block h-1.5 w-2 animate-petal rounded-[60%_40%_60%_40%] bg-[#fff3d3] opacity-0" style={{ left, top, animationDelay: delay, animationDuration: time }} />
    ))}
  </div>
)
