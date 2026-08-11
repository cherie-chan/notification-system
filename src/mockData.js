export const homeApps = [
  { id: "slack", name: "Slack" },
  { id: "teams", name: "Teams" },
  { id: "gmail", name: "Gmail" },
  { id: "whatsapp", name: "WhatsApp" },
  { id: "messages", name: "Messages" },
  { id: "messenger", name: "Messenger" },
  { id: "wechat", name: "WeChat" },
  { id: "line", name: "LINE" },
  { id: "notion", name: "Notion" },
  { id: "attention", name: "Signal", isAttention: true },
];

export const offWorkStateA = {
  heldCount: 14,
};

export const offWorkStateB = {
  heldCount: 14,
  item: {
    app: "Slack",
    team: "Checkout team",
    message: "Production is blocked and the team needs your decision.",
    reasons: ["Production impact", "Direct request"],
  },
  held: [
    { app: "Teams", message: "Design sync notes are ready for review." },
    { app: "Gmail", message: "Q3 roadmap doc shared with you." },
    { app: "WhatsApp", message: "Ops team: Standup moved to 10am." },
    { app: "Notion", message: "Meeting notes updated in the project doc." },
  ],
};

export const notificationStack = [
  {
    app: "Slack",
    team: "Checkout team",
    message: "Production is blocked and the team needs your decision.",
    time: "2m",
  },
  { app: "Gmail", team: "Finance", message: "Invoice #4021 is overdue.", time: "4m" },
  { app: "Teams", team: "Design sync", message: "Meeting starts in 10 minutes.", time: "9m" },
  { app: "WhatsApp", team: "Ops team", message: "Can you call in for the incident bridge?", time: "13m" },
  { app: "Messages", team: "Alex", message: "Can you review my PR before EOD?", time: "18m" },
  { app: "Messenger", team: "Jordan", message: "Sent you the file you asked for.", time: "21m" },
  { app: "Notion", team: "Product", message: "New comment on the roadmap doc.", time: "25m" },
  { app: "WeChat", team: "APAC team", message: "38 new messages", time: "31m" },
  { app: "LINE", team: "Tokyo office", message: "Sent the deck for tomorrow's review.", time: "40m" },
];

export const workModeData = {
  name: "Cherie",
  metrics: [
    { label: "messages needed your attention", value: 3, dot: "yellow", expandKey: "worthAttention" },
    { label: "messages came in", value: 37, dot: "gray", expandKey: "cameIn" },
    { label: "patterns learned", value: 5, dot: "outline", expandKey: "learned" },
  ],
  worthAttention: [
    {
      title: "Sarah — decision needed",
      subtitle: "Slack",
    },
    {
      title: "Checkout issue",
      subtitle: "Resolved overnight. No action needed.",
    },
  ],
  cameIn: [
    {
      title: "Standup notes posted",
      subtitle: "Teams",
    },
    {
      title: "Build passed",
      subtitle: "Slack",
    },
    {
      title: "Weekly digest",
      subtitle: "Gmail",
    },
    {
      title: "New comment on roadmap doc",
      subtitle: "Notion",
    },
    {
      title: "Meeting rescheduled",
      subtitle: "Teams",
    },
    {
      title: "Deploy completed",
      subtitle: "Slack",
    },
  ],
  learned: [
    {
      title: "You tend to ignore routine project updates outside work hours.",
    },
    {
      title: "You respond fastest to messages from your direct team.",
    },
    {
      title: "Meeting reminders rarely need immediate action.",
    },
    {
      title: "You mute channels after 6pm on weekdays.",
    },
    {
      title: "Newsletter and digest emails are almost always skipped.",
    },
  ],
};
