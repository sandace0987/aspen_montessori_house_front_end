// Feature flags for portal sections
// Set to true to enable the actual portal, false to show "Coming Soon"
export const FEATURE_FLAGS = {
  parentPortalEnabled: true,
  adminPortalEnabled: true,
  summerCampEnabled: false, // Summer Camp 2026 is over; turn on again for the 2027 camp
  chatbotEnabled: true,
} as const;
