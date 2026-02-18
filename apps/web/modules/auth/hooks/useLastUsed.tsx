import { useState, useEffect, useCallback } from "react";

import { useLocale } from "@calcom/lib/hooks/useLocale";
import { localStorage } from "@calcom/lib/webstorage";
import classNames from "@calcom/ui/classNames";

type LoginType = "saml" | "google" | "credentials";

export function useLastUsed() {
  const [lastUsed, setLastUsedState] = useState<LoginType>();

  useEffect(() => {
    const storedValue = localStorage.getItem("last_cal_login");
    if (storedValue) {
      setLastUsedState(storedValue as LoginType);
    }
  }, []);

  const setLastUsed = useCallback((value: LoginType | undefined) => {
    setLastUsedState(value);
    if (value) {
      localStorage.setItem("last_cal_login", value);
    } else {
      localStorage.removeItem("last_cal_login");
    }
  }, []);

  return [lastUsed, setLastUsed] as const;
}

export const LastUsed = ({ className }: { className?: string }) => {
  const { t } = useLocale();
  return (
    <span className={classNames("text-subtle absolute right-3 text-xs", className)}>{t("last_used")}</span>
  );
};
