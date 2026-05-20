import ConversationDeck from "@/components/conversations/ConversationDeck";

export const metadata = {
  title: "Conversation Cards — Cyber Safety Hub",
  description: "Parent-first conversation prompts for calm online safety chats with young people.",
};

export default function ConversationsPage() {
  return (
    <div style={{ padding: "20px 16px 36px", maxWidth: 1100, margin: "0 auto" }}>
      <section aria-labelledby="conversation-page-title" style={{ maxWidth: 760 }}>
        <p className="t-micro" style={{ color: "var(--cat-scams)", margin: 0, marginBottom: 8 }}>
          FOR PARENTS · BASED ON eSafety Guidance
        </p>
        <h1 id="conversation-page-title" className="t-display-l" style={{ margin: 0, maxWidth: 560 }}>
          One question at a time.
        </h1>
        <p className="t-body" style={{ color: "var(--ink-2)", margin: "12px 0 0", maxWidth: 720 }}>
          Swipe through prompts that are not lectures. Save the ones you want to bring up over breakfast.
          Skip the ones that do not fit.
        </p>
      </section>

      <ConversationDeck />

      <aside
        className="card"
        aria-label="Conversation safety note"
        style={{
          marginTop: 28,
          padding: 16,
          background: "var(--bg-warm)",
          borderStyle: "dashed",
        }}
      >
        <p style={{ margin: 0, color: "var(--ink-2)", fontSize: 13, lineHeight: 1.55 }}>
          Tip: use these questions when everyone is calm. If a child is in immediate danger, ring 000.
          For support, use Kids Helpline, eSafety, IDCARE, Lifeline, Scamwatch or ACSC from the Resources page.
        </p>
      </aside>
    </div>
  );
}
