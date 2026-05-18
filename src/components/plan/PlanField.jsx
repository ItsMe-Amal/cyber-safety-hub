function fieldId(id) {
  return `plan-${id}`;
}

export default function PlanField({ field, value, onChange, error }) {
  const id = fieldId(field.id);
  const describedBy = [field.hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ") || undefined;

  if (field.type === "choice") {
    return (
      <fieldset style={{ border: 0, padding: 0, margin: 0 }} aria-describedby={describedBy}>
        <legend style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
          {field.label}
        </legend>
        {field.hint && (
          <p id={`${id}-hint`} style={{ color: "var(--ink-3)", fontSize: 12, margin: "-4px 0 10px" }}>
            {field.hint}
          </p>
        )}
        <div className="grid" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8 }}>
          {field.options.map((option) => {
            const selected = value === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange(field.id, option)}
                className="card"
                style={{
                  minHeight: 46,
                  padding: "10px 8px",
                  borderColor: selected ? "var(--coral-200)" : "var(--hairline)",
                  background: selected ? "var(--coral-50)" : "white",
                  color: selected ? "var(--coral-600)" : "var(--ink)",
                  fontWeight: selected ? 800 : 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                {option}
              </button>
            );
          })}
        </div>
        {error && (
          <p id={`${id}-error`} style={{ color: "var(--coral-600)", fontSize: 12, margin: "8px 0 0" }}>
            {error}
          </p>
        )}
      </fieldset>
    );
  }

  if (field.type === "select") {
    return (
      <div>
        <label htmlFor={id} style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
          {field.label}
        </label>
        {field.hint && (
          <p id={`${id}-hint`} style={{ color: "var(--ink-3)", fontSize: 12, margin: "-2px 0 8px" }}>
            {field.hint}
          </p>
        )}
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(field.id, event.target.value)}
          aria-describedby={describedBy}
          style={{
            width: "100%",
            height: 50,
            border: `1px solid ${error ? "var(--coral)" : "var(--hairline)"}`,
            borderRadius: 12,
            padding: "0 14px",
            background: "white",
            color: "var(--ink)",
            font: "inherit",
            boxShadow: "var(--sh-1)",
          }}
        >
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {error && (
          <p id={`${id}-error`} style={{ color: "var(--coral-600)", fontSize: 12, margin: "8px 0 0" }}>
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div>
      <label htmlFor={id} style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
        {field.label}
      </label>
      {field.hint && (
        <p id={`${id}-hint`} style={{ color: "var(--ink-3)", fontSize: 12, margin: "-2px 0 8px" }}>
          {field.hint}
        </p>
      )}
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(field.id, event.target.value)}
        aria-describedby={describedBy}
        aria-invalid={error ? "true" : undefined}
        autoComplete={field.autoComplete}
        placeholder={field.placeholder}
        required={field.required}
        style={{
          width: "100%",
          height: 50,
          border: `1px solid ${error ? "var(--coral)" : "var(--hairline)"}`,
          borderRadius: 12,
          padding: "0 14px",
          background: "white",
          color: "var(--ink)",
          font: "inherit",
          boxShadow: "var(--sh-1)",
        }}
      />
      {error && (
        <p id={`${id}-error`} style={{ color: "var(--coral-600)", fontSize: 12, margin: "8px 0 0" }}>
          {error}
        </p>
      )}
    </div>
  );
}
