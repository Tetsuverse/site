export default function AboutLoading() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24 space-y-12 animate-pulse">
      <div className="space-y-4 max-w-2xl">
        <div className="h-4 w-40 bg-tetsu-surface-elevated rounded-xs" />
        <div className="h-14 w-3/4 bg-tetsu-surface-elevated rounded-xs" />
        <div className="h-20 w-full bg-tetsu-surface-elevated rounded-xs" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-48 bg-tetsu-surface-elevated rounded-xs" />
        <div className="h-48 bg-tetsu-surface-elevated rounded-xs" />
        <div className="h-48 bg-tetsu-surface-elevated rounded-xs" />
      </div>
    </div>
  );
}
