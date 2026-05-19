"use client";

import { jsPDF } from "jspdf";
import { FAMILY_PLAN_HELP, FAMILY_PLAN_STEPS, PRIVATE_TEMPLATE_SECTIONS } from "@/data/familyPlan";

function addWrappedText(doc, text, x, y, maxWidth, lineHeight = 6) {
  const lines = doc.splitTextToSize(text, maxWidth);
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

function ensureSpace(doc, y, needed = 24) {
  if (y + needed <= 285) return y;
  doc.addPage();
  return 18;
}

export default function PlanActions() {
  function handlePrint() {
    window.print();
  }

  function handleDownload() {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const margin = 16;
    const maxWidth = 178;
    let y = 18;

    doc.setProperties({
      title: "Cyber Safety Hub - Blank Family Incident Plan",
      subject: "Privacy-safe printable family incident plan template",
      author: "Cyber Safety Hub - Griffith University Group 18",
    });

    doc.setFillColor(15, 23, 42);
    doc.roundedRect(margin, y, maxWidth, 34, 4, 4, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Family Incident Plan", margin + 7, y + 13);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Blank privacy-safe template", margin + 7, y + 22);
    doc.text("Cyber Safety Hub does not collect or store family details.", margin + 7, y + 29);

    y += 48;
    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Use this plan offline", margin, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    y = addWrappedText(
      doc,
      "Print this page or download it as a blank template. Write private names, contacts, and account details by hand or in your own private notes. Do not type sensitive family details into this website.",
      margin,
      y,
      maxWidth,
      5
    );

    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("First response steps", margin, y);
    y += 8;

    FAMILY_PLAN_STEPS.forEach((step) => {
      y = ensureSpace(doc, y, 28);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(`${step.number} - ${step.title}`, margin, y);
      y += 6;
      doc.setFont("helvetica", "normal");
      y = addWrappedText(doc, step.body, margin, y, maxWidth, 5);
      y += 5;
    });

    y += 4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Private family notes", margin, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Fill this section in after printing or in your own private notes.", margin, y);
    y += 8;

    PRIVATE_TEMPLATE_SECTIONS.forEach((section) => {
      y = ensureSpace(doc, y, 20);
      doc.setFont("helvetica", "bold");
      doc.text(section, margin, y);
      y += 8;
      doc.setDrawColor(203, 213, 225);
      doc.line(margin, y, margin + maxWidth, y);
      y += 10;
    });

    y = ensureSpace(doc, y, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Australian help services", margin, y);
    y += 8;
    doc.setFontSize(9);
    FAMILY_PLAN_HELP.forEach((service) => {
      y = ensureSpace(doc, y, 12);
      doc.setFont("helvetica", "bold");
      doc.text(`${service.name}:`, margin, y);
      doc.setFont("helvetica", "normal");
      doc.text(service.contact, margin + 42, y);
      y += 5;
      y = addWrappedText(doc, service.detail, margin + 42, y, 132, 5);
      y += 2;
    });

    doc.save("cyber-safety-hub-blank-family-incident-plan.pdf");
  }

  return (
    <div className="no-print" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
      <button type="button" className="btn btn-primary" onClick={handleDownload}>
        Download blank plan
      </button>
      <button
        type="button"
        className="btn"
        style={{
          backgroundColor: "#FFFFFF",
          color: "var(--ink)",
          border: "1px solid var(--hairline)",
        }}
        onClick={handlePrint}
      >
        Print this page
      </button>
    </div>
  );
}
