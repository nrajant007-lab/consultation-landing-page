export const META_PIXEL_ID = "2378078359710802";

const pendingEvents: [command: "trackSingle" | "trackSingleCustom", event: string][] = [];

export function trackConsultationSuccess() {
  pendingEvents.push(["trackSingle", "Lead"], ["trackSingleCustom", "ThankYouPageView"]);
  flushMetaEvents();
}

export function flushMetaEvents() {
  const { fbq } = window as Window & {
    fbq?: (command: "trackSingle" | "trackSingleCustom", pixel: string, event: string) => void;
  };
  if (!fbq) return;

  for (const [command, event] of pendingEvents.splice(0)) {
    fbq(command, META_PIXEL_ID, event);
  }
}
