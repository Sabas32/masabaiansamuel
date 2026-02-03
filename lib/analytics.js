export function trackEvent(event, payload = {}) {
  if (typeof window === "undefined") return;

  // Replace this with your analytics provider later (PostHog, Plausible, GA, etc.)
  console.log("[analytics]", event, {
    ...payload,
    path: window.location.pathname,
    ts: new Date().toISOString(),
  });
}
