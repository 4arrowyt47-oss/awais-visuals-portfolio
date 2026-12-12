export default function Loading() {
  return (
    <div className="flex min-h-svh items-center justify-center" role="status" aria-label="Loading">
      <div className="flex flex-col items-center gap-5">
        <span className="font-display text-4xl tracking-wider">
          AWAIS VISUALS<span className="text-lime">.</span>
        </span>
        <span className="relative h-px w-40 overflow-hidden bg-line-strong">
          <span className="absolute inset-y-0 left-0 w-1/3 animate-[drift_1.2s_ease-in-out_infinite_alternate] bg-lime" />
        </span>
      </div>
    </div>
  );
}
