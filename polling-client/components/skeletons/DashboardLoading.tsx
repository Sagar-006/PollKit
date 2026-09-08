import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="flex flex-col mt-6 sm:mt-12 sm:mr-8 gap-6 justify-center items-center px-4">
      {[1, 2].map((i) => (
        <div
          key={i}
          className="w-full max-w-xl border rounded-lg overflow-hidden"
        >
          {/* Top: title + status badge */}
          <div className="flex items-center justify-between p-6">
            <Skeleton className="h-6 w-32" /> {/* Fav Batsman */}
            <Skeleton className="h-6 w-16 rounded-full" />{" "}
            {/* Expired/Active */}
          </div>

          <div className="border-t" />

          {/* Middle: dates + badges */}
          <div className="p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-4" /> {/* calendar icon */}
              <Skeleton className="h-4 w-56" /> {/* Created date */}
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-4" /> {/* clock icon */}
              <Skeleton className="h-4 w-56" /> {/* Expires date */}
            </div>

            <div className="flex gap-2 pt-2">
              <Skeleton className="h-6 w-20 rounded-full" />{" "}
              {/* Published/Draft */}
              <Skeleton className="h-6 w-28 rounded-full" /> {/* Anonymous */}
            </div>
          </div>

          <div className="border-t" />

          {/* Bottom: action buttons */}
          <div className="flex items-center justify-between p-6">
            <div className="flex gap-2">
              <Skeleton className="h-9 w-20" /> {/* Publish */}
              <Skeleton className="h-9 w-24" /> {/* Copy link */}
              <Skeleton className="h-9 w-24" /> {/* Analytics */}
            </div>
            <Skeleton className="h-6 w-16" /> {/* Delete */}
          </div>
        </div>
      ))}
    </div>
  );
}
