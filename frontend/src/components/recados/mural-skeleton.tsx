import { Skeleton } from "@/components/ui/skeleton";

/** Fichinhas pálidas enquanto o mural chega. */
export function MuralSkeleton() {
  return (
    <div className="grid gap-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="slip p-4 sm:p-5">
          <div className="flex justify-between gap-4">
            <Skeleton className="h-3.5 w-44" />
            <Skeleton className="h-3.5 w-20" />
          </div>
          <Skeleton className="mt-5 h-5 w-3/4" />
          <Skeleton className="mt-2 h-5 w-1/2" />
          <div className="mt-5 flex justify-between gap-4">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-3 w-10" />
          </div>
        </div>
      ))}
    </div>
  );
}
