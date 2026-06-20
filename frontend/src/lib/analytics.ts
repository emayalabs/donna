// Central list of custom analytics event names so they stay consistent
// between where they're fired and any dashboards/insights in PostHog.
export const AnalyticsEvent = {
  waitlistInputFocused: 'waitlist_input_focused',
  waitlistJoinClicked: 'waitlist_join_clicked',
  waitlistSignupSucceeded: 'waitlist_signup_succeeded',
  waitlistSignupFailed: 'waitlist_signup_failed',
} as const

export type AnalyticsEventName =
  (typeof AnalyticsEvent)[keyof typeof AnalyticsEvent]
