export default function PhotoPlaceholder({ title, request, className = "" }: { title: string; request: string; className?: string }) {
  return (
    <div className={`flex min-h-56 flex-col justify-end rounded-2xl border border-dashed border-orange-200/30 bg-gradient-to-br from-orange-300/[0.09] via-stone-900/40 to-teal-300/[0.06] p-5 ${className}`}>
      <span className="mb-auto text-xs font-semibold uppercase tracking-[0.18em] text-orange-200/80">Image idea</span>
      <p className="font-medium text-stone-100">{title}</p>
      <p className="mt-1 max-w-md text-sm leading-relaxed text-stone-400">{request}</p>
    </div>
  );
}
