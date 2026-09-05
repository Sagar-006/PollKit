import { LoginForm } from "@/components/login-form"
import LoginSkeleton from "@/components/skeletons/LoginSkeleton";
import { Suspense } from "react";

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Suspense fallback={<LoginSkeleton/>}>
        <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
