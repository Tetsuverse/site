export function GameCardSkeleton() {
  return (
    <div
      data-testid="game-card-skeleton"
      className="tetsu-metal-card flex flex-col overflow-hidden rounded-sm animate-pulse"
    >
      <div className="aspect-[16/10] w-full bg-tetsu-surface-elevated" />
      <div className="p-5 space-y-3">
        <div className="flex gap-2">
          <div className="h-4 w-16 bg-tetsu-surface-elevated rounded-xs" />
          <div className="h-4 w-20 bg-tetsu-surface-elevated rounded-xs" />
        </div>
        <div className="h-6 w-3/4 bg-tetsu-surface-elevated rounded-xs" />
        <div className="h-3 w-1/2 bg-tetsu-surface-elevated rounded-xs" />
        <div className="space-y-1.5 pt-2">
          <div className="h-3 w-full bg-tetsu-surface-elevated rounded-xs" />
          <div className="h-3 w-5/6 bg-tetsu-surface-elevated rounded-xs" />
        </div>
      </div>
    </div>
  );
}

export function GameGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <GameCardSkeleton key={index} />
      ))}
    </div>
  );
}
