export const META_PIXEL_ID = "2378078359710802";

const pendingEvents: string[] = [];

export function trackConsultationSuccess() {
  pendingEvents.push("ThankYouPageView");
  flushMetaEvents();
}

export function flushMetaEvents() {
  const { fbq } = window as Window & {
    fbq?: (command: "trackSingleCustom", pixel: string, event: string) => void;
  };
  if (!fbq) return;

  for (const event of pendingEvents.splice(0)) {
    fbq("trackSingleCustom", META_PIXEL_ID, event);
  }
}
