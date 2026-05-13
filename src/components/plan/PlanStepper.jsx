export default function PlanStepper({ steps, currentStep }) {
  return (
    <div aria-label={`Step ${currentStep + 1} of ${steps.length}`}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
          gap: 8,
          marginBottom: 12,
        }}
      >
        {steps.map((step, index) => {
          const active = index <= currentStep;
          return (
            <span
              key={step.id}
              aria-hidden="true"
              style={{
                height: 5,
                borderRadius: 999,
                background: active ? "white" : "rgba(255,255,255,0.28)",
              }}
            />
          );
        })}
      </div>
      <ol className="sr-only">
        {steps.map((step, index) => (
          <li key={step.id} aria-current={index === currentStep ? "step" : undefined}>
            {step.shortTitle}
          </li>
        ))}
      </ol>
    </div>
  );
}
