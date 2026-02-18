import Script from "next/script";

const EMPTY_PREFETCH_PATHS: string[] = [];
const EMPTY_PRERENDER_PATHS: string[] = [];

export function SpeculationRules({
  prefetchPathsOnHover = EMPTY_PREFETCH_PATHS,
  prerenderPathsOnHover = EMPTY_PRERENDER_PATHS,
}: {
  prefetchPathsOnHover?: string[];
  prerenderPathsOnHover?: string[];
}) {
  const speculationRules = {
    prefetch: [
      {
        urls: prefetchPathsOnHover,
        eagerness: "moderate",
      },
    ],
    prerender: [
      {
        urls: prerenderPathsOnHover,
        eagerness: "moderate",
      },
    ],
  };

  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: Speculation rules require inline script
    <Script
      dangerouslySetInnerHTML={{
        __html: `${JSON.stringify(speculationRules)}`,
      }}
      type="speculationrules"
      id="speculation-rules"
    />
  );
}
