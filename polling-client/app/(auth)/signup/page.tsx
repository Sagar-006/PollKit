import { SignupForm } from "@/components/signup-form"
import SignupLoading from "@/components/skeletons/SignupLoading"
import { Suspense } from "react"

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Suspense fallback={<SignupLoading />}>
          <SignupForm />
        </Suspense>
      </div>
    </div>
  );
}
