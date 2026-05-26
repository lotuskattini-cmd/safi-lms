"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useApp } from "@/context/AppProviders";

const publicPaths = ["/login", "/onboarding"];

const skipOnboardingPaths = ["/manager", "/admin"];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, onboardingComplete } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (publicPaths.includes(pathname)) return;
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }
    if (
      !onboardingComplete &&
      pathname !== "/onboarding" &&
      !skipOnboardingPaths.some((p) => pathname.startsWith(p))
    ) {
      router.replace("/onboarding");
    }
  }, [isAuthenticated, onboardingComplete, pathname, router]);

  if (!publicPaths.includes(pathname) && !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="w-12 h-12 rounded-full border-4 border-turquoise border-t-transparent animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}
