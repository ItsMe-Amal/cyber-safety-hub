"use client";

import { useMemo, useState } from "react";
import ConversationCard from "@/components/conversations/ConversationCard";
import { CONVERSATION_CARDS, CONVERSATION_CATEGORIES } from "@/data/conversationCards";

function getLoopedCard(cards, index) {
  if (!cards.length) return null;
  return cards[((index % cards.length) + cards.length) % cards.length];
}

export default function ConversationDeck() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(1);
  const [indicatorIndex, setIndicatorIndex] = useState(0);
  const [savedIds, setSavedIds] = useState([]);
  const [touchStartX, setTouchStartX] = useState(null);
  const filteredCards = useMemo(() => {
    if (activeCategory === "all") return CONVERSATION_CARDS;
    return CONVERSATION_CARDS.filter((card) => card.category === activeCategory);
  }, [activeCategory]);

  const activeCard = getLoopedCard(filteredCards, activeIndex);
  const visibleCards = [0, 1, 2]
    .map((offset) => getLoopedCard(filteredCards, activeIndex + offset))
    .filter(Boolean);

  const statusText = activeCard
    ? `Showing ${activeCard.category} card ${activeCard.number} of ${CONVERSATION_CARDS.length}.`
    : "No conversation cards available.";

  function selectCategory(categoryId) {
    setActiveCategory(categoryId);
    setActiveIndex(categoryId === "all" ? 1 : 0);
    setIndicatorIndex(0);
  }

  function goToNext() {
    setActiveIndex((index) => index + 1);
    setIndicatorIndex((index) => (index + 1) % 3);
  }

  function goToPrevious() {
    setActiveIndex((index) => index - 1);
    setIndicatorIndex((index) => (index + 2) % 3);
  }

  function saveCurrentAndMove() {
    if (!activeCard) return;
    setSavedIds((current) => (current.includes(activeCard.id) ? current : [...current, activeCard.id]));
    goToNext();
  }

  function handleTouchEnd(event) {
    if (touchStartX === null) return;
    const touchEndX = event.changedTouches[0].clientX;
    const distance = touchEndX - touchStartX;

    if (Math.abs(distance) > 48) {
      if (distance < 0) goToNext();
      else goToPrevious();
    }

    setTouchStartX(null);
  }

  return (
    <section aria-labelledby="conversation-deck-title" style={{ marginTop: 28 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 16,
        }}
      >
        <div>
          <h2 id="conversation-deck-title" className="t-h2" style={{ margin: 0 }}>
            Pick a prompt.
          </h2>
          <p style={{ margin: "6px 0 0", color: "var(--ink-2)", fontSize: 14 }}>
            Saved cards stay on this page while you browse. Nothing is sent or stored.
          </p>
        </div>
        <span className="pill pill-teal" aria-live="polite">
          {savedIds.length} saved
        </span>
      </div>

      <nav aria-label="Conversation card categories" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
          {CONVERSATION_CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                className={`pill ${active ? "" : "pill-outline"}`}
                aria-pressed={active}
                onClick={() => selectCategory(category.id)}
                style={{
                  border: active ? "1px solid transparent" : "1px solid var(--hairline)",
                  background: active ? category.color : "white",
                  color: active ? "white" : "var(--ink-2)",
                  cursor: "pointer",
                  flex: "0 0 auto",
                }}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </nav>

      <div aria-live="polite" className="sr-only">
        {statusText}
      </div>

      <div
        className="md:hidden"
        onTouchStart={(event) => setTouchStartX(event.touches[0].clientX)}
        onTouchEnd={handleTouchEnd}
      >
        {activeCard && (
          <div style={{ position: "relative", padding: "0 4px 6px" }}>
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "18px 16px 0",
                borderRadius: 24,
                background: "var(--bg-warm)",
                transform: "rotate(4deg)",
                boxShadow: "var(--sh-1)",
              }}
            />
            <ConversationCard
              card={activeCard}
              featured
              saved={savedIds.includes(activeCard.id)}
              style={{ transform: "rotate(-2deg)" }}
            />
          </div>
        )}
      </div>

      <div className="hidden md:grid md:grid-cols-3" style={{ gap: 20 }}>
        {visibleCards.map((card, index) => (
          <ConversationCard
            key={`${card.id}-${index}`}
            card={card}
            featured={index === 0}
            saved={savedIds.includes(card.id)}
            style={{
              transform: index === 0 ? "rotate(-1deg)" : index === 1 ? "rotate(1.5deg)" : "rotate(-0.5deg)",
              background: index === 0 ? undefined : "var(--surface)",
            }}
          />
        ))}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
          marginTop: 22,
          flexWrap: "wrap",
        }}
      >
        <button type="button" className="btn btn-ghost btn-sm" onClick={goToPrevious}>
          ← Previous
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={saveCurrentAndMove}>
          ✓ Save for later
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={goToNext}>
          Next →
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 5, marginTop: 16 }} aria-hidden="true">
        {[0, 1, 2].map((dot) => (
          <span
            key={`conversation-dot-${dot}`}
            style={{
              width: indicatorIndex === dot ? 26 : 7,
              height: 7,
              borderRadius: 999,
              background: indicatorIndex === dot ? "var(--ink)" : "var(--hairline)",
              transition: "width .18s ease, background .18s ease",
            }}
          />
        ))}
      </div>
    </section>
  );
}
