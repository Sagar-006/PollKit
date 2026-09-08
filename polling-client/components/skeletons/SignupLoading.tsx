import { Skeleton } from "@/components/ui/skeleton";

export default function SignupLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="w-full max-w-md border rounded-lg p-6 space-y-6">
        {/* Title + subtitle */}
        <div className="space-y-2">
          <Skeleton className="h-6 w-44" /> {/* Create an account */}
          <Skeleton className="h-4 w-72" /> {/* Enter your info below... */}
        </div>

        {/* Full Name */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-20" /> {/* label */}
          <Skeleton className="h-10 w-full rounded-md" /> {/* input */}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-14" /> {/* label */}
          <Skeleton className="h-10 w-full rounded-md" /> {/* input */}
          <Skeleton className="h-3 w-full" /> {/* helper line 1 */}
          <Skeleton className="h-3 w-40" /> {/* helper line 2 */}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-full rounded-md" />
          <Skeleton className="h-3 w-56" /> {/* helper text */}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-10 w-full rounded-md" />
          <Skeleton className="h-3 w-48" /> {/* helper text */}
        </div>

        {/* Submit button */}
        <Skeleton className="h-10 w-full rounded-md" />

        {/* Bottom link */}
        <div className="flex justify-center">
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
    </div>
  );
}
