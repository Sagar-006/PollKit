"use client";

import { Button } from "@/components/ui/button";
import { fetchWithRefresh } from "@/lib/api";
import { signOutAction } from "@/lib/signout";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignOutButton() {
  const [loading,setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      setLoading(true);
      const signout = await fetchWithRefresh("/api/auth/signout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })
      setLoading(false);

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Failed to sign out:", error);
    }
  };

  return (
    <Button
      variant="outline"
      onClick={handleSignOut}
      className="cursor-pointer"
      disabled={loading}
    >
      <LogOut className="mr-2 h-4 w-4 "/>
      {loading ? "Signing Out..." : "Sign Out"}
    </Button>
  );
}
