import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50 mt-16 pb-20 md:pb-8">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-600">
        <p className="font-semibold text-gray-800 mb-2">Need urgent help?</p>
        <ul className="space-y-1 mb-4">
          <li>Kids Helpline: <a href="tel:1800551800" className="text-teal-dark font-semibold">1800 55 1800</a></li>
          <li>Lifeline: <a href="tel:131114" className="text-teal-dark font-semibold">13 11 14</a></li>
          <li>eSafety: <a href="https://www.esafety.gov.au" target="_blank" rel="noopener noreferrer" className="text-teal-dark font-semibold">esafety.gov.au</a></li>
        </ul>
        <p className="text-xs text-gray-400">
          Built by Group 18 · 3821ICT WIL Project · Griffith University · Trimester 1 2026
        </p>
        <p className="text-xs text-gray-400 mt-1">
          This site collects no data — everything runs in your browser.
        </p>
      </div>
    </footer>
  );
}
