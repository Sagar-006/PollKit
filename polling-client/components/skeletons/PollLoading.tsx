import { Skeleton } from "@/components/ui/skeleton";

export default function PollLoading() {
  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto px-4 mt-6 sm:mt-10">
      {/* Top card: question, dates, badges */}
      <div className="border rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-7 w-48" /> {/* Q: Fav Batsman */}
          <Skeleton className="h-6 w-16 rounded-full" /> {/* Expired badge */}
        </div>
        <Skeleton className="h-4 w-64" /> {/* Created date */}
        <Skeleton className="h-4 w-64" /> {/* Expires date */}
        <div className="flex gap-2">
          <Skeleton className="h-6 w-20 rounded-full" /> {/* Published */}
          <Skeleton className="h-6 w-24 rounded-full" /> {/* Anonymous */}
        </div>
      </div>

      {/* Results card */}
      <div className="border rounded-lg p-6 space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-24" /> {/* Results */}
          <Skeleton className="h-5 w-28" /> {/* Total Votes */}
        </div>

        {/* Repeat for each option (e.g. Kl, Gill, Rohit) */}
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-16" /> {/* option name */}
              <Skeleton className="h-5 w-24" /> {/* vote count/% */}
            </div>
            <Skeleton className="h-3 w-full rounded-full" />{" "}
            {/* progress bar */}
          </div>
        ))}
      </div>
    </div>
  );
}
