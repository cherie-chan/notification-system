export const homeApps = [
  { id: "slack", name: "Slack" },
  { id: "teams", name: "Teams" },
  { id: "gmail", name: "Gmail" },
  { id: "whatsapp", name: "WhatsApp" },
  { id: "messages", name: "Messages" },
  { id: "messenger", name: "Messenger" },
  { id: "wechat", name: "WeChat" },
  { id: "line", name: "LINE" },
  { id: "instagram", name: "Instagram" },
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
    reasons: ["Production impact", "Direct request", "Team has been blocked"],
  },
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
  { app: "WhatsApp", team: "Mom", message: "Call me when you get a chance!", time: "13m" },
  { app: "Messages", team: "Alex", message: "Are we still on for lunch?", time: "18m" },
  { app: "Messenger", team: "Jordan", message: "Sent you the file you asked for.", time: "21m" },
  { app: "Instagram", team: "jess.codes", message: "liked your photo.", time: "25m" },
  { app: "WeChat", team: "Family group", message: "38 new messages", time: "31m" },
  { app: "LINE", team: "Travel plans", message: "Sent a sticker.", time: "40m" },
];

export const workModeData = {
  name: "Cherie",
  metrics: [
    { label: "messages needed your attention", value: 3, dot: "yellow", expandKey: "worthAttention" },
    { label: "messages came in", value: 37, dot: "gray" },
    { label: "patterns learned", value: 5, dot: "outline", expandKey: "learned" },
  ],
  worthAttention: [
    {
      title: "Sarah — decision needed",
      subtitle: "Slack",
      dot: "yellow",
    },
    {
      title: "Checkout issue",
      subtitle: "Resolved overnight. No action needed.",
      dot: "gray",
    },
  ],
  learned: "You tend to ignore routine project updates outside work hours.",
};
