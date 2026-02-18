"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useLocale } from "@calcom/lib/hooks/useLocale";
import { Button } from "@calcom/ui/components/button";
import { XIcon } from "@coss/ui/icons";

import { useOnboardingStore } from "../store/onboarding-store";

export const OnboardingContinuationPrompt = () => {
  const router = useRouter();
  const { t } = useLocale();
  const { selectedPlan, organizationDetails, teamDetails, resetOnboarding } = useOnboardingStore();
  const [isDismissed, setIsDismissed] = useState(false);

  const hasOrganizationData =
    selectedPlan === "organization" && !!organizationDetails.name?.trim() && !!organizationDetails.link?.trim();
  const hasTeamData = selectedPlan === "team" && !!teamDetails.name?.trim() && !!teamDetails.slug?.trim();

  const entityType = hasOrganizationData ? "organization" : hasTeamData ? "team" : null;
  const entityName = hasOrganizationData
    ? organizationDetails.name
    : hasTeamData
      ? teamDetails.name
      : "";

  if (isDismissed || !entityName || !entityType) {
    return null;
  }

  const handleContinue = () => {
    // Navigate to the next step based on plan type
    if (entityType === "organization") {
      // Organization flow: details -> brand -> teams -> invite
      router.push("/onboarding/organization/brand");
    } else if (entityType === "team") {
      // Team flow: details -> invite
      router.push("/onboarding/teams/invite");
    }
  };

  const handleStartOver = () => {
    resetOnboarding();
    setIsDismissed(true);
  };

  return (
    <div className="animate-fade-in fixed bottom-4 right-4 z-50">
      <div className="bg-default border-muted shadow-default relative w-[360px] rounded-lg border p-4">
        <button
          onClick={() => setIsDismissed(true)}
          className="text-muted hover:text-emphasis absolute right-2 top-2 rounded-md p-1 transition-colors">
          <XIcon className="h-4 w-4" />
        </button>

        <div className="mb-3 pr-6">
          <h3 className="text-emphasis mb-1 text-base font-semibold">
            {t("onboarding_continue_prompt_title")}
          </h3>
          <p className="text-subtle text-sm">
            {t("onboarding_continue_prompt_description", { entityName: entityName })}
          </p>
        </div>

        <div className="ml-auto flex gap-2">
          <Button onClick={handleStartOver} color="secondary">
            {t("onboarding_start_over")}
          </Button>
          <Button onClick={handleContinue} color="primary">
            {t("continue")}
          </Button>
        </div>
      </div>
    </div>
  );
};
