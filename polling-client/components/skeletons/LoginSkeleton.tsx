import { Skeleton } from "@/components/ui/skeleton";

export default function LoginSkeleton() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md rounded-xl border bg-card p-6 shadow-sm">
        {/* Title */}
        <Skeleton className="h-6 w-44" />

        {/* Description */}
        <Skeleton className="mt-3 h-4 w-72" />

        {/* Email */}
        <div className="mt-6 space-y-2">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-10 w-full rounded-md" />
        </div>

        {/* Password */}
        <div className="mt-5 space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-full rounded-md" />
        </div>

        {/* Login Button */}
        <Skeleton className="mt-6 h-10 w-full rounded-md" />

        {/* Signup text */}
        <div className="mt-4 flex justify-center">
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
    </div>
  );
}
