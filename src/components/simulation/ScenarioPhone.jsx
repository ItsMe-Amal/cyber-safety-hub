import ChatBubble from "@/components/simulation/ChatBubble";
import ChoiceCard from "@/components/simulation/ChoiceCard";
import RedFlagCallout from "@/components/simulation/RedFlagCallout";
import TypingDots from "@/components/simulation/TypingDots";

function AnswerSummary({ answer, index }) {
  const isSafe = answer.isSafe;

  return (
    <article
      className="card"
      style={{
        padding: 10,
        background: isSafe ? "var(--teal-50)" : "var(--coral-50)",
        borderColor: isSafe ? "var(--teal-100)" : "var(--coral-200)",
      }}
    >
      <div className="t-micro" style={{ color: isSafe ? "var(--teal-700)" : "var(--coral-600)", marginBottom: 4 }}>
        Question {index + 1} answered · {answer.tag}
      </div>
      <p className="t-small" style={{ color: "var(--ink-2)", margin: 0 }}>
        {answer.label}
      </p>
    </article>
  );
}

export default function ScenarioPhone({
  scenario,
  onChoose,
  paused,
  currentStep = 0,
  answers = [],
  showChoices = true,
}) {
  const questions = scenario.questions?.length
    ? scenario.questions
    : [{ id: "single", title: "Your move", messages: scenario.messages, choices: scenario.choices }];
  const question = questions[currentStep] || questions[0];
  const totalQuestions = questions.length;

  return (
    <section
      aria-label={`${scenario.title} message simulation`}
      className="card"
      style={{
        overflow: "hidden",
        borderRadius: 28,
        border: "5px solid var(--ink)",
        boxShadow: "var(--sh-3)",
        maxWidth: 390,
        width: "100%",
        margin: "0 auto",
        background: "var(--bg)",
        minHeight: 620,
        maxHeight: "calc(100vh - 120px)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 14px",
          borderBottom: "1px solid var(--hairline)",
          background: "white",
        }}
      >
        <span className="t-small" style={{ color: "var(--coral-600)", fontWeight: 800 }}>
          ← Exit
        </span>
        <span className="t-micro" style={{ color: "var(--coral-600)" }}>
          Simulation
        </span>
        <span className="t-small" style={{ color: "var(--ink-3)", fontWeight: 700 }}>
          Pause
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "12px 14px",
          borderBottom: "1px solid var(--hairline)",
          background: "white",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "var(--bg-warm)",
            display: "grid",
            placeItems: "center",
            fontSize: 11,
            fontWeight: 900,
            color: "var(--ink-3)",
          }}
        >
          {scenario.senderLabel}
        </div>
        <div style={{ minWidth: 0 }}>
          <div className="mono" style={{ fontSize: 13, fontWeight: 800, color: "var(--ink)" }}>
            {scenario.sender}
          </div>
          <div className="t-small" style={{ fontSize: 11, color: "var(--ink-3)" }}>
            {scenario.status}
          </div>
        </div>
        <span aria-hidden="true" style={{ marginLeft: "auto", color: "var(--ink-3)", fontWeight: 900 }}>
          ···
        </span>
      </div>

      <div style={{ padding: 14, display: "grid", gap: 12, flex: 1, overflowY: "auto" }}>
        <div className="t-small" style={{ textAlign: "center", color: "var(--ink-3)", fontSize: 11 }}>
          {scenario.todayLabel}
        </div>

        <div
          className="card"
          style={{
            padding: 10,
            background: "white",
            display: "grid",
            gap: 6,
          }}
        >
          <div className="t-micro" style={{ color: scenario.color }}>
            Question {currentStep + 1} of {totalQuestions}
          </div>
          <p className="t-small" style={{ margin: 0, color: "var(--ink-2)", fontWeight: 800 }}>
            {question.title}
          </p>
          {question.instruction && (
            <p className="t-small" style={{ margin: 0, color: "var(--ink-3)" }}>
              {question.instruction}
            </p>
          )}
        </div>

        {answers.length > 0 && (
          <div style={{ display: "grid", gap: 8 }} aria-label="Previous answers">
            {answers.map((answer, index) => (
              <AnswerSummary key={`${answer.questionId}-${answer.choiceId}`} answer={answer} index={index} />
            ))}
          </div>
        )}

        {question.messages.map((message) => (
          <div key={message.id} style={{ display: "grid", gap: 10 }}>
            <ChatBubble message={message} />
            {message.flags?.map((flag) => (
              <RedFlagCallout key={`${message.id}-${flag.label}`} flag={flag} />
            ))}
          </div>
        ))}

        {paused ? (
          <div className="card" style={{ padding: 14, background: "var(--bg-warm)", textAlign: "center" }}>
            <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 4 }}>
              Simulation paused
            </div>
            <p className="t-small" style={{ margin: 0, color: "var(--ink-2)" }}>
              Resume when you are ready. Nothing here is a real message.
            </p>
          </div>
        ) : (
          <TypingDots />
        )}
      </div>

      {showChoices && !paused && (
        <div
          style={{
            borderTop: "1px solid var(--hairline)",
            background: "white",
            padding: 14,
            display: "grid",
            gap: 8,
          }}
        >
          <div className="t-micro" style={{ color: "var(--coral-600)" }}>
            Your move - pick one
          </div>
          {question.choices.map((choice) => (
            <ChoiceCard key={choice.id} choice={choice} onChoose={(selected) => onChoose(selected, question)} />
          ))}
        </div>
      )}
    </section>
  );
}
