export const PRIVACY_GUIDES = [
  {
    id: "instagram",
    slug: "instagram",
    platform: "Instagram",
    tabLabel: "Instagram",
    eyebrow: "INSTAGRAM-STYLE WALKTHROUGH",
    title: "Lock down a teen's account in five steps.",
    intro:
      "Start with account privacy, then reduce stranger contact, tagging, story exposure, and visible activity. Ten quiet minutes here can prevent a lot of unwanted DMs later.",
    accent: "var(--cat-privacy)",
    soft: "var(--cat-privacy-soft)",
    startStepIndex: 0,
    note:
      'Settings menus shift from time to time. If something looks different, tap the search icon in Settings and search "Account privacy".',
    officialHelp: "Instagram Help Center — Privacy Settings & Information",
    officialUrl: "https://help.instagram.com/196883487377501",
    phone: {
      title: "Account privacy",
      rows: [
        { icon: "◷", label: "Story controls", helper: "Hide story from", control: "toggle" },
        { icon: "✓", label: "Activity status", helper: "Off", control: "toggle" },
        { icon: "🔒", label: "Private account", helper: "Only approved followers can see your stuff", control: "tap", highlight: true },
        { icon: "@", label: "Mentions", helper: "People you follow", control: "toggle" },
        { icon: "#", label: "Tags", helper: "From people you follow", control: "toggle" },
        { icon: "⌘", label: "Restricted accounts", helper: "0 accounts", control: "none" },
        { icon: "✕", label: "Blocked accounts", helper: "3 accounts", control: "toggle" },
      ],
    },
    steps: [
      {
        label: "Find Privacy",
        title: "Open Settings and Privacy.",
        body:
          "Go to the profile page, open the menu, then choose Settings and privacy. This is where Instagram groups account visibility, messages, tags, and hidden words.",
        why:
          "Starting from Settings avoids changing one post at a time. You want the account-level controls first.",
        highlightLabel: "Account privacy",
        action: "Next: Private account",
      },
      {
        label: "Message controls",
        title: "Tighten message requests.",
        body:
          "Use message controls so people outside the teen's follow network cannot jump straight into normal DMs. Keep unknown people in requests or stop them completely.",
        why:
          "Many scams and grooming attempts begin in DMs because the message feels private and urgent.",
        highlightLabel: "Message requests",
        action: "Next: Private account",
      },
      {
        label: "Private account",
        title: "Set the account to Private.",
        body:
          "Now only people they approve can see posts and stories. Existing followers stay; everyone else has to ask. This is the single biggest setting for under-16 accounts — the rest are tweaks on top.",
        why:
          "Public accounts let strangers DM, comment, and reshare. Most grooming attempts start with a follow on a public account.",
        highlightLabel: "Private account",
        action: "Next: Story hiding",
      },
      {
        label: "Story hiding",
        title: "Review stories, tags, and mentions.",
        body:
          "Limit story replies, restrict mentions to people they follow, and review tags before they appear. This reduces dog-piling, impersonation, and unwanted public attention.",
        why:
          "Tags and story replies are often used to pull teens into conversations without looking like a direct approach.",
        highlightLabel: "Story controls",
        action: "Next: Activity status",
      },
      {
        label: "Activity status",
        title: "Turn off activity clues.",
        body:
          "Turn off activity status and avoid location clues in posts. The goal is simple: strangers should not know when the teen is online, alone, or nearby.",
        why:
          "Live activity and location clues create pressure. They make it easier for strangers to time messages and build familiarity.",
        highlightLabel: "Activity status",
        action: "Done",
      },
    ],
  },
  {
    id: "tiktok",
    slug: "tiktok",
    platform: "TikTok",
    tabLabel: "TikTok",
    eyebrow: "TIKTOK PRIVACY WALKTHROUGH",
    title: "Make discovery and DMs harder by default.",
    intro:
      "TikTok privacy is about three questions: who can find the account, who can contact it, and who can reuse the teen's videos. Set these calmly before anything goes wrong.",
    accent: "var(--cat-sextortion)",
    soft: "var(--cat-sextortion-soft)",
    startStepIndex: 0,
    note:
      'TikTok age settings matter. Some teen accounts have extra limits by default, but families should still review Privacy and Family Pairing together.',
    officialHelp: "TikTok Support — Teen privacy and safety settings",
    officialUrl:
      "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/privacy-and-safety-settings-for-users-under-age-18",
    phone: {
      title: "Privacy",
      rows: [
        { icon: "🔒", label: "Private account", helper: "Only approved followers", control: "tap", highlight: true },
        { icon: "✉", label: "Direct messages", helper: "Friends or No one", control: "toggle" },
        { icon: "↻", label: "Duet", helper: "Friends", control: "toggle" },
        { icon: "✂", label: "Stitch", helper: "Friends", control: "toggle" },
        { icon: "⬇", label: "Downloads", helper: "Off", control: "toggle" },
        { icon: "💬", label: "Comments", helper: "Filter keywords", control: "none" },
      ],
    },
    steps: [
      {
        label: "Account privacy",
        title: "Switch on Private account.",
        body:
          "Go to Settings and privacy, open Privacy, then turn on Private account. Approved followers can still see content; strangers cannot browse everything by default.",
        why:
          "This reduces drive-by comments, fake followers, and adults using public videos to start a conversation.",
        highlightLabel: "Private account",
        action: "Next: DMs",
      },
      {
        label: "Direct messages",
        title: "Limit who can send DMs.",
        body:
          "Open Direct messages and choose the smallest safe audience, usually Friends or No one. For younger teens, DMs may already be unavailable or limited by age settings.",
        why:
          "A harmless-looking DM is often where pressure, scams, and grooming move out of public view.",
        highlightLabel: "Direct messages",
        action: "Next: Reuse settings",
      },
      {
        label: "Duet and Stitch",
        title: "Restrict Duet, Stitch, and downloads.",
        body:
          "Set Duet and Stitch to Friends or Only you, then turn Downloads off. This lowers the chance of videos being copied, mocked, or reused outside context.",
        why:
          "Privacy is not only who can view content — it is also who can reuse it and make it travel further.",
        highlightLabel: "Duet",
        action: "Next: Comments",
      },
      {
        label: "Comments",
        title: "Filter comments before they land.",
        body:
          "Use comment controls and keyword filters for pressure words, sexual comments, insults, and common scam terms. Keep comments from non-friends restricted.",
        why:
          "Comment piles can make a teen feel trapped or embarrassed before they ask an adult for help.",
        highlightLabel: "Comments",
        action: "Next: Family Pairing",
      },
      {
        label: "Family Pairing",
        title: "Agree on Family Pairing rules.",
        body:
          "Use Family Pairing as a conversation tool, not a secret control panel. Decide together which settings parents can manage and when to review them.",
        why:
          "Rules work better when teens understand the safety reason behind them and know they will not be punished for asking for help.",
        highlightLabel: "Family Pairing",
        action: "Done",
      },
    ],
  },
  {
    id: "snapchat",
    slug: "snapchat",
    platform: "Snapchat",
    tabLabel: "Snapchat",
    eyebrow: "SNAPCHAT PRIVACY WALKTHROUGH",
    title: "Stop location sharing and stranger contact first.",
    intro:
      "Snapchat feels casual, but location, story visibility, and contact settings can expose more than families realise. Start with Ghost Mode, then lock down contact and discovery.",
    accent: "var(--cat-grooming)",
    soft: "var(--cat-grooming-soft)",
    startStepIndex: 0,
    note:
      "Snapchat changes wording occasionally. Look for Settings, then the App & Privacy or Who Can See sections.",
    officialHelp: "Snapchat Support — Privacy Settings",
    officialUrl:
      "https://help.snapchat.com/hc/en-us/articles/7012343074580-How-do-I-change-my-privacy-settings-on-Snapchat",
    phone: {
      title: "Privacy controls",
      rows: [
        { icon: "👻", label: "See My Location", helper: "Ghost Mode on", control: "tap", highlight: true },
        { icon: "✉", label: "Contact Me", helper: "Friends", control: "toggle" },
        { icon: "◎", label: "View My Story", helper: "Friends or Custom", control: "toggle" },
        { icon: "🔍", label: "Find Friends", helper: "Off if needed", control: "toggle" },
        { icon: "🟢", label: "Activity Indicator", helper: "Off", control: "toggle" },
        { icon: "🤖", label: "My Selfie", helper: "Only Me", control: "none" },
      ],
    },
    steps: [
      {
        label: "Open Settings",
        title: "Open Profile, then Settings.",
        body:
          "Tap the profile icon, then the gear. Scroll to the privacy section before changing anything else.",
        why:
          "Snapchat has several privacy controls in one area; families should review them as a set.",
        highlightLabel: "Privacy controls",
        action: "Next: Ghost Mode",
      },
      {
        label: "Ghost Mode",
        title: "Turn on Ghost Mode.",
        body:
          "Open See My Location and turn on Ghost Mode. Also check the phone's location permission so Snapchat only has location while the app is being used, if at all.",
        why:
          "Location sharing can reveal home, school, work, and patterns of movement. This is the highest-priority Snapchat setting.",
        highlightLabel: "See My Location",
        action: "Next: Contact Me",
      },
      {
        label: "Contact Me",
        title: "Set Contact Me to Friends.",
        body:
          "Choose Friends so only people the teen has added can send Snaps, Chats, or Calls. Do not use wider contact settings for a teen account.",
        why:
          "Restricting contact limits random approaches, pressure messages, and fake accounts pretending to be mutual friends.",
        highlightLabel: "Contact Me",
        action: "Next: Story viewers",
      },
      {
        label: "Story viewers",
        title: "Choose who can view stories.",
        body:
          "Set story viewing to Friends or Custom. Use Custom when a teen needs to hide posts from specific people without creating a public profile.",
        why:
          "Stories can reveal mood, location, social groups, and routine — useful information for scammers or unsafe adults.",
        highlightLabel: "View My Story",
        action: "Next: Find Friends",
      },
      {
        label: "Discovery",
        title: "Reduce discovery and activity clues.",
        body:
          "Review Find Friends, Activity Indicator, Bitmoji, and My Selfie settings. Turn off anything that makes the teen easier to find or imitate.",
        why:
          "Small discovery features can become a map of a teen's friends, routines, and identity signals.",
        highlightLabel: "Find Friends",
        action: "Done",
      },
    ],
  },
  {
    id: "discord",
    slug: "discord",
    platform: "Discord",
    tabLabel: "Discord",
    eyebrow: "DISCORD PRIVACY WALKTHROUGH",
    title: "Keep server life separate from private DMs.",
    intro:
      "Discord privacy is different because contact often begins through shared servers. The safest family setup limits DMs, friend requests, server invites, and message requests.",
    accent: "var(--cat-antivirus)",
    soft: "var(--cat-antivirus-soft)",
    startStepIndex: 0,
    note:
      "Discord settings differ slightly on desktop and mobile. The key area is usually Settings, then Content & Social.",
    officialHelp: "Discord Support — Blocking & Privacy Settings",
    officialUrl:
      "https://support.discord.com/hc/en-us/articles/217916488-Blocking-Privacy-Settings",
    phone: {
      title: "Content & Social",
      rows: [
        { icon: "✉", label: "Direct messages", helper: "Off for non-friends", control: "tap", highlight: true },
        { icon: "+", label: "Friend Requests", helper: "Friends of friends only", control: "toggle" },
        { icon: "▣", label: "Server Settings", helper: "Review each server", control: "none" },
        { icon: "?", label: "Message Requests", helper: "Review before replying", control: "toggle" },
        { icon: "⛔", label: "Blocked Users", helper: "Use early", control: "none" },
        { icon: "⚑", label: "Report User", helper: "Save evidence", control: "none" },
      ],
    },
    steps: [
      {
        label: "Direct messages",
        title: "Block DMs from non-friends.",
        body:
          "Open User Settings, then Content & Social. Turn off direct messages from people who only share a server, and apply the change to existing servers when asked.",
        why:
          "Many Discord risks start when a public server conversation becomes a private DM with someone the teen does not actually know.",
        highlightLabel: "Direct messages",
        action: "Next: Friend requests",
      },
      {
        label: "Friend requests",
        title: "Narrow friend requests.",
        body:
          "Open Friend Requests and turn off Everyone. For a stricter teen setup, also turn off Server Members so only friends-of-friends can add the account.",
        why:
          "Friend requests can create false familiarity: 'we are in the same server, so I must be safe'.",
        highlightLabel: "Friend Requests",
        action: "Next: Server check",
      },
      {
        label: "Server check",
        title: "Review each server separately.",
        body:
          "Check the teen's largest servers first. Look for server-specific privacy settings, public channels, invite rules, and whether adults can DM members.",
        why:
          "A single unsafe server can undo careful account-level settings if DMs or mentions are allowed too widely.",
        highlightLabel: "Server Settings",
        action: "Next: Message Requests",
      },
      {
        label: "Message requests",
        title: "Treat message requests as a pause point.",
        body:
          "Do not accept message requests automatically. Review the profile, shared server, mutual friends, and first message before replying.",
        why:
          "Message requests are useful because they give the teen a moment to stop, screenshot, and ask someone before engaging.",
        highlightLabel: "Message Requests",
        action: "Next: Block and report",
      },
      {
        label: "Block and report",
        title: "Block early and report when needed.",
        body:
          "If someone pressures, threatens, sexualises, or asks to move platforms, screenshot first, then block and report. Tell a trusted adult without deleting evidence.",
        why:
          "Fast blocking reduces pressure; reporting helps platforms act against accounts that target young people.",
        highlightLabel: "Blocked Users",
        action: "Done",
      },
    ],
  },
];

export function getPrivacyGuide(slug = "instagram") {
  return PRIVACY_GUIDES.find((guide) => guide.slug === slug);
}

export function getPrivacyGuideSlugs() {
  return PRIVACY_GUIDES.map((guide) => guide.slug);
}
