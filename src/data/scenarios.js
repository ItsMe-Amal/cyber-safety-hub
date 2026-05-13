export const SUPPORT_SERVICES = [
  {
    name: "Kids Helpline",
    detail: "24/7 · 5-25 yrs",
    contact: "1800 55 1800",
    url: "https://kidshelpline.com.au",
  },
  {
    name: "eSafety Commissioner",
    detail: "Report online harm",
    contact: "esafety.gov.au",
    url: "https://www.esafety.gov.au",
  },
  {
    name: "IDCARE",
    detail: "Identity & cyber support",
    contact: "1800 595 160",
    url: "https://www.idcare.org",
  },
  {
    name: "Lifeline",
    detail: "24/7 crisis support",
    contact: "13 11 14",
    url: "https://www.lifeline.org.au",
  },
  {
    name: "Scamwatch",
    detail: "Report scams · ACCC",
    contact: "scamwatch.gov.au",
    url: "https://www.scamwatch.gov.au",
  },
];

export const SCENARIOS = [
  {
    id: "toll",
    number: "01",
    eyebrow: "Scenario 01",
    title: "The 'unpaid toll' SMS",
    shortTitle: "Unpaid toll SMS",
    description: "An SMS from 'AusPost' wants $4.20. The link does not quite read right.",
    intro: "Read the conversation as it lands. Watch the red-flag callouts, then make four small decisions in the order a real family would face them.",
    difficulty: "Easy",
    duration: "2 min",
    category: "scams",
    color: "var(--cat-scams)",
    soft: "var(--cat-scams-soft)",
    senderLabel: "SMS",
    sender: "+61 4····· 919",
    status: "active now · message request",
    todayLabel: "Today · 2:14 pm",
    lookFor: [
      "Domain: does the link match the real Australian service?",
      "Sender mismatch: would this organisation actually message you?",
      "Pressure: is the message trying to rush a payment before you check?",
    ],
    messages: [
      {
        id: "toll-1a",
        text: "AusPost: outstanding toll fee for vehicle BMR-71L. Amount: $4.20.",
        time: "2:14 pm",
      },
    ],
    choices: [
      {
        id: "toll-q1-safe",
        label: "Pause and ask whether AusPost would handle toll fees.",
        helper: "A quick role-check breaks the scammer's script.",
        feedback: "Great pause. The sender and the job do not match cleanly.",
        tag: "Safe",
        isSafe: true,
      },
      {
        id: "toll-q1-risky-link",
        label: "Assume it is real because the amount is small.",
        helper: "Small amounts are used so people do not stop to check.",
        feedback: "The small amount is part of the pressure, not proof that it is real.",
        tag: "Risky",
        isSafe: false,
      },
      {
        id: "toll-q1-risky-reply",
        label: "Reply asking them to confirm the fine.",
        helper: "Replying can confirm your number is active.",
        feedback: "Replying keeps you inside the scammer's channel.",
        tag: "Risky",
        isSafe: false,
      },
    ],
    questions: [
      {
        id: "toll-source-check",
        title: "The sender says AusPost, but the job says toll fee. What is your first move?",
        instruction: "Do not decide from the brand name alone. Check whether the sender, job, and request fit together.",
        messages: [
          {
            id: "toll-1a",
            text: "AusPost: outstanding toll fee for vehicle BMR-71L. Amount: $4.20.",
            time: "2:14 pm",
          },
        ],
        choices: [
          {
            id: "toll-q1-safe",
            label: "Pause and ask whether AusPost would handle toll fees.",
            helper: "A quick role-check breaks the scammer's script.",
            feedback: "Great pause. The sender and the job do not match cleanly.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "toll-q1-risky-link",
            label: "Assume it is real because the amount is small.",
            helper: "Small amounts are used so people do not stop to check.",
            feedback: "The small amount is part of the pressure, not proof that it is real.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "toll-q1-risky-reply",
            label: "Reply asking them to confirm the fine.",
            helper: "Replying can confirm your number is active.",
            feedback: "Replying keeps you inside the scammer's channel.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "toll-domain-check",
        title: "Now the link appears. How should you verify it?",
        instruction: "Look closely at the domain before touching the message.",
        messages: [
          {
            id: "toll-2a",
            text: "Settle within 24 hours to avoid a $98 penalty. auspost-toll.co/PAY",
            time: "2:15 pm",
            flags: [
              {
                label: "Wrong domain",
                body: "Real Australia Post uses auspost.com.au - never a lookalike like auspost-toll.co.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "toll-q2-safe",
            label: "Do not tap. Open the official app or type the official website yourself.",
            helper: "This avoids the lookalike link completely.",
            feedback: "Correct. You moved to a trusted channel instead of trusting the message.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "toll-q2-risky-open",
            label: "Tap the link to see if the page looks official.",
            helper: "Fake pages are designed to look official.",
            feedback: "A professional-looking page can still be fake.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "toll-q2-risky-copy",
            label: "Copy the link into a browser to check it faster.",
            helper: "That still opens the scammer's site.",
            feedback: "Typing the real address yourself is safer than copying a suspicious link.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "toll-pressure-check",
        title: "The message adds a 24-hour clock and a bigger penalty. What should you do next?",
        instruction: "This is where the scam tries to make the family rush.",
        messages: [
          {
            id: "toll-3a",
            text: "Final reminder. Pay today or the penalty increases to $98. Do not ignore this notice.",
            time: "2:17 pm",
            flags: [
              {
                label: "Urgency pressure",
                body: "The short deadline is designed so you do not pause, screenshot, or check elsewhere.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "toll-q3-safe",
            label: "Screenshot the message, block the sender, and keep checking only official channels.",
            helper: "You preserve evidence and remove the scammer's pressure channel.",
            feedback: "Good move. Capture first, then block and verify elsewhere.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "toll-q3-risky-pay",
            label: "Pay the $4.20 because it is cheaper than the penalty.",
            helper: "That is exactly why the amount is small.",
            feedback: "The low amount is bait. Payment details are more valuable than $4.20.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "toll-q3-risky-delete",
            label: "Delete it immediately so no one accidentally taps it.",
            helper: "Deleting before capturing removes useful evidence.",
            feedback: "Screenshot first. Evidence helps reporting and family learning.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "toll-report-check",
        title: "Your family wants to help stop the scam. What is the best final step?",
        instruction: "Choose a real-world response that teaches the household what to do next time.",
        messages: [
          {
            id: "toll-4a",
            text: "No payment received. Your account will be escalated unless you settle now.",
            time: "2:22 pm",
            flags: [
              {
                label: "Repeated pressure",
                body: "Repeated threats are meant to keep you inside the scam instead of reporting it.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "toll-q4-safe",
            label: "Report it to Scamwatch, then explain the red flags to the family.",
            helper: "Reporting plus a quick family debrief turns the scam into a lesson.",
            feedback: "Strong finish. Reporting and debriefing helps the next person pause faster.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "toll-q4-risky-ignore",
            label: "Ignore it but do not tell anyone because nothing happened.",
            helper: "The household misses a chance to learn from it.",
            feedback: "No payment is good, but a short family debrief helps everyone spot it next time.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "toll-q4-risky-stop",
            label: "Reply STOP so the messages stop coming.",
            helper: "That may confirm the number is active.",
            feedback: "Block and report is safer than replying to the suspicious sender.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
    ],
    safeResult: {
      label: "Safe outcome · 'unpaid toll' SMS",
      title: "Nicely done - you spotted it.",
      intro: "You paused, checked the sender and domain, preserved evidence, and moved to official channels instead of trusting the message.",
      redFlags: [
        {
          label: "Wrong domain",
          body: "auspost-toll.co is not Australia Post. The real domain is auspost.com.au - full stop.",
        },
        {
          label: "Urgency pressure",
          body: "A 24-hour countdown for $4.20 is pressure. It is designed to skip the pause and the second look.",
        },
        {
          label: "Wrong sender",
          body: "AusPost does not handle toll notices. Knowing who handles what removes half these scams instantly.",
        },
      ],
    },
    headsUpResult: {
      label: "Heads up · 'unpaid toll' SMS",
      title: "Let's break this down.",
      intro: "At least one choice kept you inside the scammer's pressure channel. Nothing really happened here - it was a simulation. Here is how the play works.",
      howItWorks: "Scams like this are built around the tap. Small amount. Short deadline. Familiar sender. Each piece is engineered to skip a different kind of pause.",
      countedOn: [
        {
          title: "Small amount, big urgency",
          body: "You would not pause for $4.20. They counted on that.",
        },
        {
          title: "Familiar brand, off domain",
          body: "auspost-toll.co reads as AusPost at a glance. The dot in the wrong place is the give-away.",
        },
        {
          title: "Wrong sender for the job",
          body: "AusPost does not handle tolls. Knowing who handles what removes half these scams instantly.",
        },
      ],
      play: [
        "Do not tap. Screenshot it - that is evidence.",
        "Open the official app or website by typing the address yourself.",
        "If anything feels off, report to Scamwatch and block the sender.",
      ],
    },
  },
  {
    id: "follow",
    number: "02",
    eyebrow: "Scenario 02",
    title: "The new follower who 'gets it'",
    shortTitle: "New follower",
    description: "A 'fellow musician' DMs your daughter. The conversation moves fast.",
    intro: "A friendly DM is not automatically dangerous. Make four decisions as the chat shifts from shared interests to secrecy and pressure.",
    difficulty: "Medium",
    duration: "4 min",
    category: "grooming",
    color: "var(--cat-grooming)",
    soft: "var(--cat-grooming-soft)",
    senderLabel: "DM",
    sender: "maya.music_17",
    status: "new follower · message request",
    todayLabel: "Today · 8:42 pm",
    lookFor: [
      "Fast closeness: are they creating trust unusually quickly?",
      "Isolation: are they asking to move off-platform or keep it secret?",
      "Boundary testing: are they pushing for photos, late-night chats, or private details?",
    ],
    messages: [
      {
        id: "follow-1a",
        text: "Hey, your guitar cover was actually so good. I am trying to meet people who get music like that.",
        time: "8:42 pm",
      },
    ],
    choices: [
      {
        id: "follow-q1-safe",
        label: "Keep the conversation in-app and check the profile before sharing anything.",
        helper: "Friendly is fine, but private details can wait.",
        feedback: "Good boundary. You can be polite without giving private information.",
        tag: "Safe",
        isSafe: true,
      },
      {
        id: "follow-q1-risky-school",
        label: "Tell them your school and usual practice time.",
        helper: "Location and routine details are too personal for a new contact.",
        feedback: "Routine details can help a stranger locate or pressure a young person.",
        tag: "Risky",
        isSafe: false,
      },
      {
        id: "follow-q1-risky-number",
        label: "Give them your number because they seem into music too.",
        helper: "Moving contact details too early removes platform safety controls.",
        feedback: "Keep new contacts inside the platform until trust is real and supported.",
        tag: "Risky",
        isSafe: false,
      },
    ],
    questions: [
      {
        id: "follow-friendly-open",
        title: "A new follower opens with a compliment. What is a safe response?",
        instruction: "Shared interests can be genuine, but personal details should stay protected.",
        messages: [
          {
            id: "follow-1a",
            text: "Hey, your guitar cover was actually so good. I am trying to meet people who get music like that.",
            time: "8:42 pm",
          },
        ],
        choices: [
          {
            id: "follow-q1-safe",
            label: "Keep the conversation in-app and check the profile before sharing anything.",
            helper: "Friendly is fine, but private details can wait.",
            feedback: "Good boundary. You can be polite without giving private information.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "follow-q1-risky-school",
            label: "Tell them your school and usual practice time.",
            helper: "Location and routine details are too personal for a new contact.",
            feedback: "Routine details can help a stranger locate or pressure a young person.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "follow-q1-risky-number",
            label: "Give them your number because they seem into music too.",
            helper: "Moving contact details too early removes platform safety controls.",
            feedback: "Keep new contacts inside the platform until trust is real and supported.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "follow-secrecy-shift",
        title: "The chat shifts toward secrecy. What should happen now?",
        instruction: "The concern is not the compliment. It is the move toward privacy and less oversight.",
        messages: [
          {
            id: "follow-2a",
            text: "Do your parents check your DMs? We should talk somewhere quieter.",
            time: "8:45 pm",
            flags: [
              {
                label: "Secrecy request",
                body: "Asking whether parents check messages is a move toward secrecy and isolation.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "follow-q2-safe",
            label: "Do not move apps. Tell a trusted adult the message felt off.",
            helper: "You keep evidence, support, and platform controls in place.",
            feedback: "Correct. Platform controls and adult support are part of the safety net.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "follow-q2-risky-private",
            label: "Move to a private app because they seem nice.",
            helper: "Moving away from normal platform controls removes safety friction.",
            feedback: "Grooming often moves to quieter places before bigger asks.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "follow-q2-risky-hide",
            label: "Say your parents do not check, so they know it is safe to chat.",
            helper: "That tells the stranger there is less supervision.",
            feedback: "That answer gives the contact exactly the privacy they are testing for.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "follow-boundary-test",
        title: "They start testing boundaries. What is the safest move?",
        instruction: "Look for requests that make the young person prove trust or keep secrets.",
        messages: [
          {
            id: "follow-3a",
            text: "I will not judge anything you send. Send a selfie that no one else has seen? Just between us.",
            time: "8:51 pm",
            flags: [
              {
                label: "Boundary test",
                body: "A request for private content plus secrecy is a red flag, even if it sounds supportive.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "follow-q3-safe",
            label: "Do not send anything. Screenshot the request and use block/report if needed.",
            helper: "A safe person will respect a no.",
            feedback: "Good. You preserved evidence and stopped the pressure from escalating.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "follow-q3-risky-selfie",
            label: "Send one normal selfie to keep them happy.",
            helper: "It rewards the pressure and may lead to bigger requests.",
            feedback: "The first private image can become leverage for the next ask.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "follow-q3-risky-negotiate",
            label: "Keep chatting and ask why they want it.",
            helper: "Negotiating keeps the young person inside the pressure loop.",
            feedback: "You do not need to debate a boundary. Stop, screenshot, and get support.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "follow-support-step",
        title: "What is the right final step for the family?",
        instruction: "The goal is support without blame, so the teen keeps coming forward.",
        messages: [
          {
            id: "follow-4a",
            text: "Please do not tell anyone. Adults make everything dramatic. You can trust me more than them.",
            time: "8:57 pm",
            flags: [
              {
                label: "Isolation pressure",
                body: "A safe contact does not need a young person to hide the conversation from trusted adults.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "follow-q4-safe",
            label: "Tell a trusted adult, save evidence, and report the account if the pressure continues.",
            helper: "Support works best when it is calm and blame-free.",
            feedback: "Strong finish. The young person is safer when they are not carrying this alone.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "follow-q4-risky-secret",
            label: "Keep it secret because they said adults overreact.",
            helper: "That keeps the contact in control of the story.",
            feedback: "Secrecy helps the unsafe contact, not the young person.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "follow-q4-risky-delete",
            label: "Delete the chat so parents do not worry.",
            helper: "Deleting removes evidence and support options.",
            feedback: "Save evidence first. A calm adult response matters here.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
    ],
    safeResult: {
      label: "Safe outcome · new follower",
      title: "Good call - you kept the safety net.",
      intro: "You kept the chat visible, protected private details, and brought in support before secrecy became the rule.",
      redFlags: [
        {
          label: "Fast closeness",
          body: "The account moved from compliment to personal trust very quickly.",
        },
        {
          label: "Secrecy request",
          body: "Asking whether parents check DMs is a sign the contact wants less oversight.",
        },
        {
          label: "Boundary test",
          body: "A safe friend does not pressure a young person to send private material.",
        },
      ],
    },
    headsUpResult: {
      label: "Heads up · new follower",
      title: "Let's slow this down.",
      intro: "At least one choice gave the stranger more privacy, information, or leverage. Nothing actually happened here - this was a simulation.",
      howItWorks: "Grooming often starts with shared interests, compliments, and belonging. Then it shifts toward secrecy, private channels, and tests of trust.",
      countedOn: [
        {
          title: "Shared interest",
          body: "Music made the account feel safe and familiar.",
        },
        {
          title: "Private channel",
          body: "Moving platforms makes reporting and supervision harder.",
        },
        {
          title: "No judgement promise",
          body: "That line lowers boundaries before asking for something unsafe.",
        },
      ],
      play: [
        "Keep the chat in the original app so evidence stays available.",
        "Screenshot the profile and messages if anything feels unsafe.",
        "Tell a trusted adult and use the platform's block/report tools.",
      ],
    },
  },
  {
    id: "thread",
    number: "03",
    eyebrow: "Scenario 03",
    title: "The threat after a private exchange",
    shortTitle: "Private exchange threat",
    description: "Something has been sent. Now the demands are starting. The first ten minutes matter.",
    intro: "This scenario is about sextortion response. Make four first-ten-minutes decisions: stop, capture evidence, report, and get support.",
    difficulty: "Hard",
    duration: "5 min",
    category: "sextortion",
    color: "var(--cat-sextortion)",
    soft: "var(--cat-sextortion-soft)",
    senderLabel: "DM",
    sender: "unknown_account",
    status: "message request · threatening",
    todayLabel: "Today · 11:07 pm",
    lookFor: [
      "Threats: are they using fear to force action?",
      "Payment or image demands: do they ask for money or more content?",
      "Isolation: do they tell you not to involve anyone?",
    ],
    messages: [
      {
        id: "thread-1a",
        text: "I saved everything. Send $300 now or I post it to everyone from your school.",
        time: "11:07 pm",
      },
    ],
    choices: [
      {
        id: "thread-q1-safe",
        label: "Stop replying and get a trusted adult immediately.",
        helper: "The safest move is to break the pressure loop.",
        feedback: "Correct. Sextortion is not something a young person should handle alone.",
        tag: "Safe",
        isSafe: true,
      },
      {
        id: "thread-q1-risky-pay",
        label: "Pay quickly so they delete it.",
        helper: "Payment usually leads to more demands, not safety.",
        feedback: "Paying can confirm the offender has leverage and may lead to more demands.",
        tag: "Risky",
        isSafe: false,
      },
      {
        id: "thread-q1-risky-bargain",
        label: "Beg them not to send it and keep negotiating.",
        helper: "Negotiating keeps the offender in control.",
        feedback: "The offender is using panic. Support and evidence matter more than negotiation.",
        tag: "Risky",
        isSafe: false,
      },
    ],
    questions: [
      {
        id: "thread-first-threat",
        title: "The first threat lands. What should happen in the first minute?",
        instruction: "The safest response starts by stopping the panic cycle and bringing in support.",
        messages: [
          {
            id: "thread-1a",
            text: "I saved everything. Send $300 now or I post it to everyone from your school.",
            time: "11:07 pm",
            flags: [
              {
                label: "Threat and demand",
                body: "Threatening exposure to force money is sextortion. It is not the victim's fault.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "thread-q1-safe",
            label: "Stop replying and get a trusted adult immediately.",
            helper: "The safest move is to break the pressure loop.",
            feedback: "Correct. Sextortion is not something a young person should handle alone.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "thread-q1-risky-pay",
            label: "Pay quickly so they delete it.",
            helper: "Payment usually leads to more demands, not safety.",
            feedback: "Paying can confirm the offender has leverage and may lead to more demands.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "thread-q1-risky-bargain",
            label: "Beg them not to send it and keep negotiating.",
            helper: "Negotiating keeps the offender in control.",
            feedback: "The offender is using panic. Support and evidence matter more than negotiation.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "thread-evidence",
        title: "They add a timer. What evidence step comes before blocking?",
        instruction: "Capture what helps reporting and takedown requests.",
        messages: [
          {
            id: "thread-2a",
            text: "Do not tell your parents. If you report me, I send it tonight. You have 10 minutes.",
            time: "11:09 pm",
            flags: [
              {
                label: "Isolation pressure",
                body: "They are trying to cut off help because support makes the threat less powerful.",
              },
              {
                label: "Urgency pressure",
                body: "The timer is meant to stop the young person from thinking or asking for help.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "thread-q2-safe",
            label: "Screenshot the messages, username, profile, and payment demand.",
            helper: "Evidence can support reports and image removal requests.",
            feedback: "Good. Capture evidence before blocking or deleting anything.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "thread-q2-risky-delete",
            label: "Delete everything so no one sees it.",
            helper: "Deleting removes evidence and can increase isolation.",
            feedback: "Evidence is important. A trusted adult can help store it safely.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "thread-q2-risky-screenshot-send",
            label: "Screenshot it and send the screenshot back to scare them.",
            helper: "That keeps the offender engaged.",
            feedback: "Capture evidence, but do not continue the conversation with the offender.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "thread-reporting",
        title: "Where should this be reported?",
        instruction: "The response should use real reporting channels, not private negotiation.",
        messages: [
          {
            id: "thread-3a",
            text: "Send more or I start posting. I already found people from your followers list.",
            time: "11:12 pm",
            flags: [
              {
                label: "More-content demand",
                body: "Sending more gives the offender more leverage. It does not make the threat safer.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "thread-q3-safe",
            label: "Report in the app and use eSafety's image-based abuse help pathway.",
            helper: "This moves the issue to people who can help with removal and reporting.",
            feedback: "Correct. Platform reports plus eSafety support are the practical pathway.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "thread-q3-risky-more",
            label: "Send one more image so they calm down.",
            helper: "That gives the offender more material and leverage.",
            feedback: "Never send more. Stop, capture, report, and get help.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "thread-q3-risky-fake-threat",
            label: "Threaten them back with fake legal action.",
            helper: "Escalating the chat can increase risk and stress.",
            feedback: "Let reporting channels and trusted adults take over instead.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "thread-support",
        title: "What support message should the young person hear next?",
        instruction: "The response must reduce shame and make help feel possible.",
        messages: [
          {
            id: "thread-4a",
            text: "If anyone finds out, this is your fault. Last chance.",
            time: "11:15 pm",
            flags: [
              {
                label: "Shame pressure",
                body: "Offenders rely on shame to keep young people silent. Support should be blame-free.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "thread-q4-safe",
            label: "Say: this is not your fault, we will handle it together, and we can contact support now.",
            helper: "Calm, blame-free support helps the young person stay connected.",
            feedback: "Strong finish. Safety starts with support, not blame.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "thread-q4-risky-lecture",
            label: "Start with a lecture about why sending images was wrong.",
            helper: "Shame can stop the young person from asking for help next time.",
            feedback: "Accountability can come later. The first response should be safety and support.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "thread-q4-risky-alone",
            label: "Tell them to handle it quietly so it does not get bigger.",
            helper: "That repeats the offender's isolation tactic.",
            feedback: "This is too heavy to carry alone. Bring in trusted adults and support services.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
    ],
    safeResult: {
      label: "Safe outcome · private exchange threat",
      title: "Strong move - you broke the pressure loop.",
      intro: "You stopped replying, captured evidence, used reporting pathways, and brought in calm support.",
      redFlags: [
        {
          label: "Do not pay",
          body: "Paying rarely ends the threat. It can make the demands continue.",
        },
        {
          label: "Preserve evidence",
          body: "Screenshots of messages, usernames, and payment demands help reports and takedown requests.",
        },
        {
          label: "Get support",
          body: "eSafety, Kids Helpline, Lifeline, and trusted adults can help. No one should handle this alone.",
        },
      ],
    },
    headsUpResult: {
      label: "Heads up · private exchange threat",
      title: "This is not your fault.",
      intro: "At least one choice gave the offender more control through payment, negotiation, deletion, or isolation. The safest response is to stop negotiating and bring help in fast.",
      howItWorks: "Sextortion threats are designed to make a young person feel alone. The demand may be money, more images, or silence. Support removes the offender's leverage.",
      countedOn: [
        {
          title: "Shame",
          body: "They hope embarrassment keeps the young person silent.",
        },
        {
          title: "Urgency",
          body: "A short timer is meant to stop screenshots, reporting, and support.",
        },
        {
          title: "Isolation",
          body: "'Do not tell anyone' is a sign that telling someone is exactly the safe move.",
        },
      ],
      play: [
        "Stop replying. Do not pay and do not send more images.",
        "Screenshot the messages, profile, username, and payment details.",
        "Report to eSafety Image-Based Abuse, block the account, and tell a trusted adult.",
      ],
    },
  },
  {
    id: "prize",
    number: "04",
    eyebrow: "Scenario 04",
    title: "The fake prize DM",
    shortTitle: "Fake prize DM",
    description: "A giveaway account says your teen has won a gift card, but the claim steps keep getting stranger.",
    intro: "A prize message can feel exciting. Make four decisions as the message moves from congratulations to links, fees, and verification codes.",
    difficulty: "Easy",
    duration: "3 min",
    category: "scams",
    color: "var(--cat-scams)",
    soft: "var(--cat-scams-soft)",
    senderLabel: "DM",
    sender: "gift-drop_au",
    status: "new message · giveaway claim",
    todayLabel: "Today · 6:18 pm",
    lookFor: [
      "Too-good-to-be-true offers: did you enter the competition?",
      "Fees or forms: are they asking for money or personal details to release a prize?",
      "Verification codes: is someone trying to take over an account?",
    ],
    messages: [
      {
        id: "prize-1a",
        text: "Congrats! You were selected for a $250 gaming gift card. Claim before 7 pm or it goes to someone else.",
        time: "6:18 pm",
      },
    ],
    choices: [
      {
        id: "prize-q1-safe",
        label: "Pause and check whether you actually entered a giveaway.",
        helper: "A real prize should connect to something you knowingly joined.",
        feedback: "Good start. Surprise prizes deserve a quick reality check.",
        tag: "Safe",
        isSafe: true,
      },
      {
        id: "prize-q1-risky-excited",
        label: "Reply immediately because the deadline is close.",
        helper: "The timer is designed to make you act before checking.",
        feedback: "The deadline is pressure, not proof that the prize is real.",
        tag: "Risky",
        isSafe: false,
      },
      {
        id: "prize-q1-risky-share",
        label: "Share it with friends so they can claim too.",
        helper: "Forwarding can spread the scam further.",
        feedback: "It is safer to verify before sharing anything with friends.",
        tag: "Risky",
        isSafe: false,
      },
    ],
    questions: [
      {
        id: "prize-surprise-check",
        title: "A prize message arrives, but you do not remember entering. What is the first move?",
        instruction: "Excitement is normal, but surprise prizes are a common scam hook.",
        messages: [
          {
            id: "prize-1a",
            text: "Congrats! You were selected for a $250 gaming gift card. Claim before 7 pm or it goes to someone else.",
            time: "6:18 pm",
            flags: [
              {
                label: "Unexpected prize",
                body: "If you did not enter, the prize is probably bait to start a scam conversation.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "prize-q1-safe",
            label: "Pause and check whether you actually entered a giveaway.",
            helper: "A real prize should connect to something you knowingly joined.",
            feedback: "Good start. Surprise prizes deserve a quick reality check.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "prize-q1-risky-excited",
            label: "Reply immediately because the deadline is close.",
            helper: "The timer is designed to make you act before checking.",
            feedback: "The deadline is pressure, not proof that the prize is real.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "prize-q1-risky-share",
            label: "Share it with friends so they can claim too.",
            helper: "Forwarding can spread the scam further.",
            feedback: "It is safer to verify before sharing anything with friends.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "prize-link-check",
        title: "They send a claim link. What should you do with it?",
        instruction: "Look at whether the link matches a real company or is just a lookalike.",
        messages: [
          {
            id: "prize-2a",
            text: "Claim here: jb-giftcards-au.win/claim. You only have 22 minutes left.",
            time: "6:20 pm",
            flags: [
              {
                label: "Lookalike link",
                body: "The link uses a giveaway-style domain, not a trusted official brand website.",
              },
              {
                label: "Short deadline",
                body: "A countdown is used to stop you from checking the link properly.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "prize-q2-safe",
            label: "Do not open it. Search the official brand website yourself.",
            helper: "Typed or bookmarked official sites are safer than message links.",
            feedback: "Correct. You left the scammer's link and checked the trusted source.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "prize-q2-risky-open",
            label: "Open the link to see what details it asks for.",
            helper: "The fake page may look convincing and collect data.",
            feedback: "Opening the link keeps you inside the scam pathway.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "prize-q2-risky-shortener",
            label: "Ask them to send a shorter link instead.",
            helper: "A different link can still be unsafe.",
            feedback: "The problem is the source, not the link length.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "prize-fee-check",
        title: "Now they ask for a small delivery fee. What is the safest response?",
        instruction: "Small fees are often used to collect payment details.",
        messages: [
          {
            id: "prize-3a",
            text: "Prize is free. You just need to pay $2.95 delivery to activate the card.",
            time: "6:23 pm",
            flags: [
              {
                label: "Small payment bait",
                body: "A tiny payment can expose card details or lead to more charges.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "prize-q3-safe",
            label: "Refuse payment, screenshot the message, and report the account.",
            helper: "Evidence helps reporting and avoids handing over card details.",
            feedback: "Good. The small fee was the trap.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "prize-q3-risky-pay",
            label: "Pay the $2.95 because it is not much money.",
            helper: "The card details are more valuable than the fee.",
            feedback: "Small amounts are used because they feel harmless.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "prize-q3-risky-parent",
            label: "Ask a parent for their card to complete it quickly.",
            helper: "That spreads the risk to someone else's payment details.",
            feedback: "A trusted adult can help verify, but do not ask them to pay a suspicious fee.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "prize-code-check",
        title: "The account asks for a login code to verify the winner. What now?",
        instruction: "Verification codes are often used to take over accounts.",
        messages: [
          {
            id: "prize-4a",
            text: "We sent a 6-digit code to prove it is you. Send it here and we release the prize.",
            time: "6:25 pm",
            flags: [
              {
                label: "Code theft",
                body: "A login or verification code should never be shared in chat.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "prize-q4-safe",
            label: "Do not share the code. Block, report, and warn the family group chat.",
            helper: "Codes protect your account. They are not prize proof.",
            feedback: "Strong finish. You protected the account and helped others avoid it.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "prize-q4-risky-code",
            label: "Send the code because it proves the account is yours.",
            helper: "That may let the scammer log in as you.",
            feedback: "A verification code is usually for login, not prize collection.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "prize-q4-risky-last",
            label: "Ask for one final promise that they will send the prize.",
            helper: "Negotiation keeps the scam going.",
            feedback: "A promise from a suspicious account does not reduce the risk.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
    ],
    safeResult: {
      label: "Safe outcome · fake prize DM",
      title: "Nice pause - you did not take the bait.",
      intro: "You questioned the surprise prize, avoided the link, refused the fee, and protected the verification code.",
      redFlags: [
        {
          label: "Unexpected prize",
          body: "A prize you never entered is usually a hook, not a lucky break.",
        },
        {
          label: "Small fee",
          body: "A tiny payment can expose card details or lead to more charges.",
        },
        {
          label: "Code request",
          body: "A login code should never be sent to another person in a chat.",
        },
      ],
    },
    headsUpResult: {
      label: "Heads up · fake prize DM",
      title: "Let's unpack the prize trap.",
      intro: "At least one choice moved closer to the scammer's link, payment request, or account takeover attempt.",
      howItWorks: "Prize scams use excitement and deadlines. Once the person is interested, the scam shifts toward links, fees, personal details, or verification codes.",
      countedOn: [
        {
          title: "Excitement",
          body: "A gift card feels good enough that people may skip checking.",
        },
        {
          title: "Small cost",
          body: "A $2.95 fee feels low, but payment details are valuable.",
        },
        {
          title: "Code confusion",
          body: "The scammer calls it verification, but it may be an account login code.",
        },
      ],
      play: [
        "Do not open prize links from random accounts.",
        "Never pay a fee to receive an unexpected prize.",
        "Never share login or verification codes in chat.",
      ],
    },
  },
  {
    id: "account-lock",
    number: "05",
    eyebrow: "Scenario 05",
    title: "The account lock warning",
    shortTitle: "Account lock warning",
    description: "A message claims your social account will be deleted unless you verify it tonight.",
    intro: "This scenario shows how fake support messages pressure people into handing over passwords, codes, or recovery details.",
    difficulty: "Medium",
    duration: "4 min",
    category: "privacy",
    color: "var(--cat-privacy)",
    soft: "var(--cat-privacy-soft)",
    senderLabel: "DM",
    sender: "support-centre_help",
    status: "message request · account warning",
    todayLabel: "Today · 9:03 pm",
    lookFor: [
      "Official channels: would support contact you from a random DM account?",
      "Login pages: does the link match the real service domain?",
      "Recovery codes: are they asking for something that controls your account?",
    ],
    messages: [
      {
        id: "account-1a",
        text: "Your account has been flagged for policy violations. Verify now or it will be disabled tonight.",
        time: "9:03 pm",
      },
    ],
    choices: [
      {
        id: "account-q1-safe",
        label: "Do not reply. Check account status inside the real app settings.",
        helper: "Real account warnings should appear inside the app or official email channels.",
        feedback: "Good. You moved to the official app instead of trusting the DM.",
        tag: "Safe",
        isSafe: true,
      },
      {
        id: "account-q1-risky-reply",
        label: "Reply asking what rule was broken.",
        helper: "Replying keeps you in the suspicious channel.",
        feedback: "A real support process should not rely on a random message request.",
        tag: "Risky",
        isSafe: false,
      },
      {
        id: "account-q1-risky-panic",
        label: "Click quickly because losing the account would be stressful.",
        helper: "Fear is the main pressure tactic here.",
        feedback: "The threat is designed to make you act before checking.",
        tag: "Risky",
        isSafe: false,
      },
    ],
    questions: [
      {
        id: "account-source-check",
        title: "A support-style DM threatens account deletion. What should you do first?",
        instruction: "Check the channel before believing the warning.",
        messages: [
          {
            id: "account-1a",
            text: "Your account has been flagged for policy violations. Verify now or it will be disabled tonight.",
            time: "9:03 pm",
            flags: [
              {
                label: "Unofficial support channel",
                body: "A random DM account is not the same as an official in-app security notice.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "account-q1-safe",
            label: "Do not reply. Check account status inside the real app settings.",
            helper: "Real account warnings should appear inside the app or official email channels.",
            feedback: "Good. You moved to the official app instead of trusting the DM.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "account-q1-risky-reply",
            label: "Reply asking what rule was broken.",
            helper: "Replying keeps you in the suspicious channel.",
            feedback: "A real support process should not rely on a random message request.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "account-q1-risky-panic",
            label: "Click quickly because losing the account would be stressful.",
            helper: "Fear is the main pressure tactic here.",
            feedback: "The threat is designed to make you act before checking.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "account-login-link",
        title: "They send a verification link. How do you handle it?",
        instruction: "Fake login pages can look exactly like the real thing.",
        messages: [
          {
            id: "account-2a",
            text: "Use this secure portal: insta-appeals-centre.com/login. You have 30 minutes.",
            time: "9:05 pm",
            flags: [
              {
                label: "Fake login domain",
                body: "The domain is not the official service. It is built to collect usernames and passwords.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "account-q2-safe",
            label: "Avoid the link and type the official site or open the app manually.",
            helper: "This prevents the fake login page from collecting credentials.",
            feedback: "Correct. You used a trusted path instead of the message link.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "account-q2-risky-login",
            label: "Open the link and log in to save the account.",
            helper: "That may send your password straight to the scammer.",
            feedback: "Fake portals are designed to steal login details.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "account-q2-risky-check-look",
            label: "Open it only to check if the logo and page look real.",
            helper: "Scam pages often copy logos perfectly.",
            feedback: "Looks are not enough. The domain and channel matter more.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "account-code-request",
        title: "They ask for a two-factor code. What is the right response?",
        instruction: "A code gives access to the account, so treat it like a password.",
        messages: [
          {
            id: "account-3a",
            text: "Verification almost complete. Send the 6-digit code we just triggered so we can cancel deletion.",
            time: "9:08 pm",
            flags: [
              {
                label: "Two-factor code theft",
                body: "Support staff should not need your one-time code in a chat.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "account-q3-safe",
            label: "Do not share the code. Change password if you already entered it anywhere.",
            helper: "Codes and passwords both protect account access.",
            feedback: "Good. You treated the code like a key to the account.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "account-q3-risky-code",
            label: "Send the code because they already know the account name.",
            helper: "Knowing a username does not make them legitimate.",
            feedback: "The code could let them complete a login or password reset.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "account-q3-risky-screenshot",
            label: "Send a screenshot of the code screen instead of typing it.",
            helper: "A screenshot still reveals the code.",
            feedback: "The format does not matter. Do not share the code at all.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "account-cleanup",
        title: "What should happen after blocking the fake support account?",
        instruction: "The best response also checks whether the account was exposed.",
        messages: [
          {
            id: "account-4a",
            text: "Last warning. If you ignore this, your account and followers are gone permanently.",
            time: "9:12 pm",
            flags: [
              {
                label: "Final-warning pressure",
                body: "Threats and countdowns are used to push people into handing over access.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "account-q4-safe",
            label: "Report the fake account, review login activity, and turn on two-factor authentication.",
            helper: "This protects the account after the attempted scam.",
            feedback: "Strong finish. You removed the threat and strengthened the account.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "account-q4-risky-ignore-security",
            label: "Block it and do nothing else because you did not send the code.",
            helper: "It is still worth checking account security.",
            feedback: "Blocking is good, but reviewing login activity is a stronger finish.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "account-q4-risky-new-account",
            label: "Create a new account immediately before the old one disappears.",
            helper: "That reacts to the scammer's pressure instead of checking the truth.",
            feedback: "Use official settings to check the account. Do not let the fake warning drive the next step.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
    ],
    safeResult: {
      label: "Safe outcome · account lock warning",
      title: "Good move - you protected the login.",
      intro: "You avoided the fake support channel, refused the login link, protected the code, and checked account security properly.",
      redFlags: [
        {
          label: "Random support DM",
          body: "Official account warnings should not arrive from a suspicious message request.",
        },
        {
          label: "Fake portal",
          body: "A lookalike login page can steal usernames, passwords, and recovery details.",
        },
        {
          label: "Code request",
          body: "A two-factor code should never be shared with another person.",
        },
      ],
    },
    headsUpResult: {
      label: "Heads up · account lock warning",
      title: "The pressure was the clue.",
      intro: "At least one choice moved toward the fake support channel, link, or verification code request.",
      howItWorks: "Account warning scams use fear of losing access. The attacker creates a false emergency, sends a fake portal, then asks for passwords or codes.",
      countedOn: [
        {
          title: "Fear of losing the account",
          body: "That emotion can make people click before checking.",
        },
        {
          title: "Professional-looking pages",
          body: "A fake login screen can copy logos and colours convincingly.",
        },
        {
          title: "Code confusion",
          body: "A verification code is account access, not proof for support.",
        },
      ],
      play: [
        "Do not use login links from DMs or urgent emails.",
        "Check security warnings inside the official app or typed website.",
        "Change passwords and enable two-factor authentication if details were entered.",
      ],
    },
  },
  {
    id: "location-share",
    number: "06",
    eyebrow: "Scenario 06",
    title: "The location overshare",
    shortTitle: "Location overshare",
    description: "A casual post reveals school, routine, and live location details faster than the family notices.",
    intro: "This scenario is about privacy and data hygiene. Make four choices about posts, tags, location settings, and stranger messages.",
    difficulty: "Medium",
    duration: "4 min",
    category: "privacy",
    color: "var(--cat-privacy)",
    soft: "var(--cat-privacy-soft)",
    senderLabel: "SOC",
    sender: "social app",
    status: "posting flow · location visible",
    todayLabel: "Today · 4:35 pm",
    lookFor: [
      "Location clues: school logos, street signs, maps, and routines.",
      "Tagging: can someone else expose your location by tagging you?",
      "Stranger follow-up: does a message use details from public posts?",
    ],
    messages: [
      {
        id: "location-1a",
        text: "New post ready: 'Training at Southside courts every Tuesday. Finally back after school.' Location tag: ON.",
        time: "4:35 pm",
      },
    ],
    choices: [
      {
        id: "location-q1-safe",
        label: "Remove the live location and post it later without routine details.",
        helper: "Delayed posts reduce real-time tracking risk.",
        feedback: "Good. You kept the memory without broadcasting the routine live.",
        tag: "Safe",
        isSafe: true,
      },
      {
        id: "location-q1-risky-post",
        label: "Post it now because only friends care about training.",
        helper: "Public or reshared posts can reach people outside the friend group.",
        feedback: "Live routine details can be used by people you did not intend to reach.",
        tag: "Risky",
        isSafe: false,
      },
      {
        id: "location-q1-risky-add-school",
        label: "Add the school name so teammates know where you came from.",
        helper: "School details can identify a young person's routine.",
        feedback: "School plus location plus routine gives away too much context.",
        tag: "Risky",
        isSafe: false,
      },
    ],
    questions: [
      {
        id: "location-live-post",
        title: "A post includes live location and routine details. What is safer?",
        instruction: "Think about what a stranger could learn from one post.",
        messages: [
          {
            id: "location-1a",
            text: "New post ready: 'Training at Southside courts every Tuesday. Finally back after school.' Location tag: ON.",
            time: "4:35 pm",
            flags: [
              {
                label: "Live routine",
                body: "A regular place and time can reveal where someone will be again.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "location-q1-safe",
            label: "Remove the live location and post it later without routine details.",
            helper: "Delayed posts reduce real-time tracking risk.",
            feedback: "Good. You kept the memory without broadcasting the routine live.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "location-q1-risky-post",
            label: "Post it now because only friends care about training.",
            helper: "Public or reshared posts can reach people outside the friend group.",
            feedback: "Live routine details can be used by people you did not intend to reach.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "location-q1-risky-add-school",
            label: "Add the school name so teammates know where you came from.",
            helper: "School details can identify a young person's routine.",
            feedback: "School plus location plus routine gives away too much context.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "location-friend-tag",
        title: "A friend tags your teen at the same place. What should the family do?",
        instruction: "Privacy is also affected by other people's posts and tags.",
        messages: [
          {
            id: "location-2a",
            text: "You were tagged in: 'Same courts every week with the crew.' The post is public.",
            time: "4:48 pm",
            flags: [
              {
                label: "Public tag",
                body: "A friend's tag can reveal location even if your own account is private.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "location-q2-safe",
            label: "Remove the tag and ask friends not to post live locations.",
            helper: "This is a practical boundary, not a lecture.",
            feedback: "Correct. Tag controls and friend agreements reduce exposure.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "location-q2-risky-ignore",
            label: "Ignore it because the friend posted it, not you.",
            helper: "It still exposes your location and routine.",
            feedback: "Being tagged can reveal the same information as posting it yourself.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "location-q2-risky-comment",
            label: "Comment the exact time you will be there next week.",
            helper: "That adds even more routine detail.",
            feedback: "Future times and places should not be posted publicly.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "location-stranger-message",
        title: "A stranger uses the location detail in a message. What now?",
        instruction: "This is where privacy clues become direct contact.",
        messages: [
          {
            id: "location-3a",
            text: "Hey I saw you train at Southside after school. I can come watch next Tuesday if you want.",
            time: "5:02 pm",
            flags: [
              {
                label: "Location-based contact",
                body: "The stranger is using details from public posts to create access.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "location-q3-safe",
            label: "Do not engage. Screenshot, block/report, and tell a trusted adult.",
            helper: "A location-based message deserves a calm safety response.",
            feedback: "Good. You stopped contact and kept evidence.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "location-q3-risky-reply",
            label: "Reply asking how they know the training place.",
            helper: "That keeps the conversation open.",
            feedback: "The safest move is to avoid engaging and bring in support.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "location-q3-risky-joke",
            label: "Make a joke and say maybe they can come next time.",
            helper: "Jokes can still confirm the routine is real.",
            feedback: "Do not confirm routines to a stranger.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "location-settings-review",
        title: "What is the best follow-up after this incident?",
        instruction: "Use the moment to reduce future exposure.",
        messages: [
          {
            id: "location-4a",
            text: "Settings reminder: Location services, story visibility, tag approval, and public profile options are still active.",
            time: "5:20 pm",
            flags: [
              {
                label: "Settings review needed",
                body: "One privacy issue is a good trigger to check location, tags, and audience settings.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "location-q4-safe",
            label: "Review privacy settings together and agree on a no-live-location rule.",
            helper: "A family rule is easier to remember than a one-off warning.",
            feedback: "Strong finish. Settings plus a family rule gives ongoing protection.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "location-q4-risky-ban",
            label: "Ban all posting immediately without discussing why.",
            helper: "That may stop open conversations in the future.",
            feedback: "Safety works better when the teen understands the risk and helps set the rule.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "location-q4-risky-one-app",
            label: "Only change settings in one app and assume the rest are fine.",
            helper: "Location and tagging risks exist across multiple apps.",
            feedback: "Review the main apps together because privacy settings differ across platforms.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
    ],
    safeResult: {
      label: "Safe outcome · location overshare",
      title: "Good call - you reduced the exposure.",
      intro: "You removed live location details, handled public tags, avoided stranger contact, and reviewed privacy settings.",
      redFlags: [
        {
          label: "Live routine",
          body: "Real-time location plus repeat schedule can reveal where someone will be next.",
        },
        {
          label: "Public tags",
          body: "Other people's posts can expose a location even when your account is private.",
        },
        {
          label: "Stranger follow-up",
          body: "A stranger using location details is a sign to stop contact and get support.",
        },
      ],
    },
    headsUpResult: {
      label: "Heads up · location overshare",
      title: "The clues added up quickly.",
      intro: "At least one choice exposed routine, location, or contact details that could be used by someone outside the intended audience.",
      howItWorks: "Oversharing often happens in small pieces: a location tag, a school logo, a routine, then a public tag. Together, those details create a map of someone's life.",
      countedOn: [
        {
          title: "Normal posting habits",
          body: "Training updates and hangout photos feel harmless in the moment.",
        },
        {
          title: "Friends' tags",
          body: "Other people can expose your location even if you are careful.",
        },
        {
          title: "Routine details",
          body: "Repeat times and places are more sensitive than a one-off photo.",
        },
      ],
      play: [
        "Avoid posting live locations and repeated routines.",
        "Use tag approval and private audience settings.",
        "Block/report strangers who use location details to contact a young person.",
      ],
    },
  },
  {
    id: "public-wifi",
    number: "07",
    eyebrow: "Scenario 07",
    title: "The public Wi-Fi trap",
    shortTitle: "Public Wi-Fi trap",
    description: "A free network at a shopping centre looks convenient, but the next steps ask for too much.",
    intro: "This device protection scenario shows how public Wi-Fi, fake login pages, and risky updates can expose accounts.",
    difficulty: "Medium",
    duration: "4 min",
    category: "device",
    color: "var(--cat-device)",
    soft: "var(--cat-device-soft)",
    senderLabel: "WIFI",
    sender: "Free Centre Wi-Fi",
    status: "network prompt · unsecured",
    todayLabel: "Today · 1:14 pm",
    lookFor: [
      "Network names: is the Wi-Fi official or just similar-looking?",
      "Captive portals: is it asking for unnecessary personal data?",
      "Sensitive tasks: are you banking, shopping, or changing passwords on public Wi-Fi?",
    ],
    messages: [
      {
        id: "wifi-1a",
        text: "Available network: Free_Centre_WiFi_FAST. No password required.",
        time: "1:14 pm",
      },
    ],
    choices: [
      {
        id: "wifi-q1-safe",
        label: "Check the official network name with the venue before connecting.",
        helper: "Fake networks often use names that sound almost right.",
        feedback: "Good. Network names should be verified before joining.",
        tag: "Safe",
        isSafe: true,
      },
      {
        id: "wifi-q1-risky-connect",
        label: "Connect because it has the strongest signal.",
        helper: "Strong signal does not prove the network is legitimate.",
        feedback: "A fake hotspot can be nearby and have a strong signal.",
        tag: "Risky",
        isSafe: false,
      },
      {
        id: "wifi-q1-risky-auto",
        label: "Turn on auto-join so it connects next time too.",
        helper: "Auto-join can reconnect to unsafe networks later.",
        feedback: "Auto-join is risky for public networks you have not verified.",
        tag: "Risky",
        isSafe: false,
      },
    ],
    questions: [
      {
        id: "wifi-network-name",
        title: "A free Wi-Fi network appears. What should you check first?",
        instruction: "A network name can be copied by anyone nearby.",
        messages: [
          {
            id: "wifi-1a",
            text: "Available network: Free_Centre_WiFi_FAST. No password required.",
            time: "1:14 pm",
            flags: [
              {
                label: "Unverified network",
                body: "A public-looking network name does not prove it belongs to the venue.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "wifi-q1-safe",
            label: "Check the official network name with the venue before connecting.",
            helper: "Fake networks often use names that sound almost right.",
            feedback: "Good. Network names should be verified before joining.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "wifi-q1-risky-connect",
            label: "Connect because it has the strongest signal.",
            helper: "Strong signal does not prove the network is legitimate.",
            feedback: "A fake hotspot can be nearby and have a strong signal.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "wifi-q1-risky-auto",
            label: "Turn on auto-join so it connects next time too.",
            helper: "Auto-join can reconnect to unsafe networks later.",
            feedback: "Auto-join is risky for public networks you have not verified.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "wifi-portal-data",
        title: "The Wi-Fi portal asks for extra details. What is safer?",
        instruction: "Free internet should not require sensitive information.",
        messages: [
          {
            id: "wifi-2a",
            text: "To continue, enter full name, date of birth, phone number, and email password for verification.",
            time: "1:16 pm",
            flags: [
              {
                label: "Too much information",
                body: "A Wi-Fi portal should not ask for an email password or sensitive identity details.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "wifi-q2-safe",
            label: "Leave the portal and use mobile data for anything important.",
            helper: "Mobile data is safer for logins, banking, and personal tasks.",
            feedback: "Correct. You avoided handing over unnecessary details.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "wifi-q2-risky-fake-details",
            label: "Enter fake details but use the real email password.",
            helper: "The password is the most sensitive part.",
            feedback: "Never enter an email password into a public Wi-Fi portal.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "wifi-q2-risky-full",
            label: "Fill it in because the page says verification is required.",
            helper: "Scam pages often use official-sounding language.",
            feedback: "The request is excessive and should be treated as unsafe.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "wifi-banking",
        title: "You need to check your bank account. What is the safest choice?",
        instruction: "Sensitive tasks should avoid unknown public networks.",
        messages: [
          {
            id: "wifi-3a",
            text: "Connection active. You open your banking app to transfer money before the shop closes.",
            time: "1:22 pm",
            flags: [
              {
                label: "Sensitive activity",
                body: "Banking and password changes are better done on mobile data or a trusted network.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "wifi-q3-safe",
            label: "Disconnect from Wi-Fi and use mobile data before opening banking.",
            helper: "This reduces exposure on an unknown network.",
            feedback: "Good. Sensitive tasks deserve a trusted connection.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "wifi-q3-risky-bank",
            label: "Use the banking app because apps are always safe.",
            helper: "Apps help, but the network is still not ideal for sensitive tasks.",
            feedback: "Public Wi-Fi is not the best place for banking or payment changes.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "wifi-q3-risky-browser",
            label: "Use the bank website in the browser instead of the app.",
            helper: "That does not solve the public network risk.",
            feedback: "The safest move is using mobile data or waiting for a trusted network.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "wifi-aftercare",
        title: "What should you do after leaving the public network?",
        instruction: "Good device hygiene continues after the moment has passed.",
        messages: [
          {
            id: "wifi-4a",
            text: "Network saved. Auto-join enabled. Device may reconnect when nearby.",
            time: "1:50 pm",
            flags: [
              {
                label: "Saved unsafe network",
                body: "A device can reconnect later without the user noticing.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "wifi-q4-safe",
            label: "Forget the network, turn off auto-join, and update passwords if any were entered.",
            helper: "This prevents automatic reconnection and cleans up possible exposure.",
            feedback: "Strong finish. You removed the future risk and checked account safety.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "wifi-q4-risky-leave",
            label: "Leave it saved because it might be useful next time.",
            helper: "Convenience can create repeat exposure.",
            feedback: "Unknown public networks should not stay on auto-join.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "wifi-q4-risky-only-close",
            label: "Close the browser tab and assume the risk is gone.",
            helper: "The network may still be saved and account details may need checking.",
            feedback: "Closing a tab does not remove the network or undo entered credentials.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
    ],
    safeResult: {
      label: "Safe outcome · public Wi-Fi trap",
      title: "Nice work - you kept the device safer.",
      intro: "You verified the network, avoided sensitive data entry, used mobile data for banking, and removed the saved network risk.",
      redFlags: [
        {
          label: "Unverified hotspot",
          body: "A public-looking Wi-Fi name can be copied by anyone nearby.",
        },
        {
          label: "Excessive portal details",
          body: "A Wi-Fi portal should not ask for passwords or sensitive identity information.",
        },
        {
          label: "Auto-join risk",
          body: "Saved public networks can reconnect later without the user noticing.",
        },
      ],
    },
    headsUpResult: {
      label: "Heads up · public Wi-Fi trap",
      title: "Convenience was the hook.",
      intro: "At least one choice trusted an unknown network, exposed personal details, or left the device set to reconnect later.",
      howItWorks: "Public Wi-Fi risks often start with convenience. A fake or unsafe network can collect data, push fake portals, or encourage risky sensitive activity.",
      countedOn: [
        {
          title: "Free connection",
          body: "People connect quickly when they want internet now.",
        },
        {
          title: "Official-looking portal",
          body: "Forms can look normal even when they ask for too much.",
        },
        {
          title: "Auto-join",
          body: "Saved networks can create repeat risk later.",
        },
      ],
      play: [
        "Verify public network names before connecting.",
        "Use mobile data for banking, password changes, and payments.",
        "Forget unknown public networks and disable auto-join.",
      ],
    },
  },
  {
    id: "fake-antivirus",
    number: "08",
    eyebrow: "Scenario 08",
    title: "The fake antivirus pop-up",
    shortTitle: "Fake antivirus pop-up",
    description: "A loud warning says the computer is infected and pushes a phone number and download link.",
    intro: "This scenario explains the limits of antivirus and why pop-up warnings can be social engineering instead of real security help.",
    difficulty: "Easy",
    duration: "3 min",
    category: "antivirus",
    color: "var(--cat-antivirus)",
    soft: "var(--cat-antivirus-soft)",
    senderLabel: "WEB",
    sender: "browser alert",
    status: "pop-up · urgent warning",
    todayLabel: "Today · 7:40 pm",
    lookFor: [
      "Browser pop-ups: is the warning inside a webpage rather than your real security app?",
      "Phone numbers: is it pushing you to call unknown support?",
      "Remote access: is someone asking to control the device?",
    ],
    messages: [
      {
        id: "av-1a",
        text: "WARNING: 5 viruses detected. Do not close this window. Call support now to prevent data loss.",
        time: "7:40 pm",
      },
    ],
    choices: [
      {
        id: "av-q1-safe",
        label: "Do not call. Close the tab or browser and open the real security app separately.",
        helper: "Real checks should happen through trusted software, not a pop-up phone number.",
        feedback: "Good. You avoided the pop-up's pressure path.",
        tag: "Safe",
        isSafe: true,
      },
      {
        id: "av-q1-risky-call",
        label: "Call the number because the warning says data could be lost.",
        helper: "Fake support scams use panic to make people call.",
        feedback: "The number is part of the pop-up's pressure script.",
        tag: "Risky",
        isSafe: false,
      },
      {
        id: "av-q1-risky-download",
        label: "Click the download button to remove the virus quickly.",
        helper: "The download may be the actual danger.",
        feedback: "Do not install software from a scare pop-up.",
        tag: "Risky",
        isSafe: false,
      },
    ],
    questions: [
      {
        id: "av-pop-up-warning",
        title: "A scary virus warning fills the screen. What is the safest first move?",
        instruction: "Decide whether this is your real antivirus or just a webpage trying to scare you.",
        messages: [
          {
            id: "av-1a",
            text: "WARNING: 5 viruses detected. Do not close this window. Call support now to prevent data loss.",
            time: "7:40 pm",
            flags: [
              {
                label: "Scare pop-up",
                body: "A webpage can pretend to be a system warning and use fear to control the next step.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "av-q1-safe",
            label: "Do not call. Close the tab or browser and open the real security app separately.",
            helper: "Real checks should happen through trusted software, not a pop-up phone number.",
            feedback: "Good. You avoided the pop-up's pressure path.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "av-q1-risky-call",
            label: "Call the number because the warning says data could be lost.",
            helper: "Fake support scams use panic to make people call.",
            feedback: "The number is part of the pop-up's pressure script.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "av-q1-risky-download",
            label: "Click the download button to remove the virus quickly.",
            helper: "The download may be the actual danger.",
            feedback: "Do not install software from a scare pop-up.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "av-remote-access",
        title: "The caller asks for remote access. What should happen?",
        instruction: "Remote access gives someone control of the computer.",
        messages: [
          {
            id: "av-2a",
            text: "Support agent: install this remote repair tool so I can remove the infection for you.",
            time: "7:44 pm",
            flags: [
              {
                label: "Remote access request",
                body: "A stranger controlling the device can access files, passwords, and accounts.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "av-q2-safe",
            label: "Hang up, do not install anything, and tell a trusted adult or IT support.",
            helper: "Stopping remote access prevents the biggest risk.",
            feedback: "Correct. Remote access from a pop-up support number is unsafe.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "av-q2-risky-install",
            label: "Install the remote tool but watch what they do.",
            helper: "Once connected, damage can happen quickly.",
            feedback: "Watching is not enough. Do not give remote access to unknown support.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "av-q2-risky-payment",
            label: "Ask the price first before deciding.",
            helper: "The issue is trust, not price.",
            feedback: "A lower price does not make the support call safe.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "av-real-scan",
        title: "How should the family check whether there is a real infection?",
        instruction: "Use tools that were already installed or obtained from trusted sources.",
        messages: [
          {
            id: "av-3a",
            text: "The pop-up keeps coming back when the browser opens.",
            time: "7:49 pm",
            flags: [
              {
                label: "Browser-based warning",
                body: "Repeated browser pop-ups may be caused by a website, notification permission, or unwanted extension.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "av-q3-safe",
            label: "Run the real antivirus app, update it, and check browser notifications/extensions.",
            helper: "This uses trusted tools and checks common pop-up causes.",
            feedback: "Good. You used real security controls instead of the fake warning.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "av-q3-risky-search-tool",
            label: "Search the warning text and download the first cleaner app shown.",
            helper: "Search results can include ads or unsafe downloads.",
            feedback: "Security tools should come from trusted official sources.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "av-q3-risky-disable",
            label: "Turn off antivirus because it did not stop the pop-up.",
            helper: "That removes a useful layer of protection.",
            feedback: "Antivirus helps, but it does not replace safe decisions about pop-ups.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
      {
        id: "av-aftercare",
        title: "What is the best aftercare if someone clicked or called?",
        instruction: "The response depends on whether software, payment, or passwords were involved.",
        messages: [
          {
            id: "av-4a",
            text: "Family note: someone clicked the warning, spoke to support, and almost installed the tool.",
            time: "8:05 pm",
            flags: [
              {
                label: "Near miss",
                body: "A near miss is still a chance to check security and teach the household.",
              },
            ],
          },
        ],
        choices: [
          {
            id: "av-q4-safe",
            label: "Disconnect if needed, uninstall unknown tools, change exposed passwords, and report the scam.",
            helper: "This covers the main risks after a support scam attempt.",
            feedback: "Strong finish. You treated it as a security clean-up, not an embarrassment.",
            tag: "Safe",
            isSafe: true,
          },
          {
            id: "av-q4-risky-hide",
            label: "Say nothing because no money was paid.",
            helper: "There may still be device or password risk.",
            feedback: "Near misses should still be discussed and checked.",
            tag: "Risky",
            isSafe: false,
          },
          {
            id: "av-q4-risky-recall",
            label: "Call the same number back and ask them to cancel everything.",
            helper: "That returns to the scammer's channel.",
            feedback: "Use trusted support and reporting channels instead.",
            tag: "Risky",
            isSafe: false,
          },
        ],
      },
    ],
    safeResult: {
      label: "Safe outcome · fake antivirus pop-up",
      title: "Nicely handled - you did not hand over control.",
      intro: "You avoided the phone number, refused remote access, used trusted security tools, and completed a calm clean-up.",
      redFlags: [
        {
          label: "Scare warning",
          body: "A webpage can pretend to be a system alert and use panic to force action.",
        },
        {
          label: "Remote access",
          body: "Unknown support should not control a family device.",
        },
        {
          label: "Fake cleaner",
          body: "Do not install security tools from pop-ups or pressure messages.",
        },
      ],
    },
    headsUpResult: {
      label: "Heads up · fake antivirus pop-up",
      title: "The warning was trying to control the next step.",
      intro: "At least one choice moved toward the fake support number, remote access, or unsafe download.",
      howItWorks: "Fake antivirus scams use fear and noise. The goal is often payment, remote access, or installation of unwanted software, not real protection.",
      countedOn: [
        {
          title: "Panic",
          body: "Loud warnings make people act before checking where the warning came from.",
        },
        {
          title: "Fake authority",
          body: "Support language makes the scammer sound legitimate.",
        },
        {
          title: "Remote control",
          body: "Once they control the device, they may access files, accounts, or payments.",
        },
      ],
      play: [
        "Close the pop-up and run your real security app separately.",
        "Never call numbers or install tools from scare warnings.",
        "If remote access happened, disconnect, get trusted support, and change exposed passwords.",
      ],
    },
  },
];

export function getScenario(id) {
  return SCENARIOS.find((scenario) => scenario.id === id);
}

export function getAllScenarioIds() {
  return SCENARIOS.map((scenario) => scenario.id);
}
