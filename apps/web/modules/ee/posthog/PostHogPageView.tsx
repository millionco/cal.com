"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { usePostHog } from "posthog-js/react";
import { Suspense, useEffect } from "react";

const TRACKED_ROUTES = [
  "/signup",
  "/auth/verify-email",
  "/getting-started",
  "/onboarding/getting-started",
  "/settings/teams/new",
  "/settings/teams",
];

function PostHogPageViewInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const posthog = usePostHog();

  useEffect(() => {
    const shouldTrack = TRACKED_ROUTES.some((route) => pathname?.startsWith(route));

    if (!shouldTrack) return;

    // Track pageviews
    if (pathname && posthog) {
      let url = window.origin + pathname;
      if (searchParams?.toString()) {
        url = `${url}?${searchParams.toString()}`;
      }
      posthog.capture("$pageview", {
        $current_url: url,
      });
    }
  }, [pathname, searchParams, posthog]);

  return null;
}

export default function PostHogPageView() {
  return (
    <Suspense>
      <PostHogPageViewInner />
    </Suspense>
  );
}
