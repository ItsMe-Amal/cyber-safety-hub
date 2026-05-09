import Link from "next/link";
import {
  AlertTriangle,
  Heart,
  Lock,
  Shield,
  Smartphone,
  Wifi,
  ArrowRight,
  Phone,
} from "lucide-react";

const QUICK_ACTIONS = [
  {
    href: "/modules/sextortion",
    title: "Sextortion just happened",
    subtitle: "First 30 minutes guide",
    icon: AlertTriangle,
    bg: "bg-coral",
  },
  {
    href: "/simulate",
    title: "Practice spotting threats",
    subtitle: "3 realistic simulations",
    icon: Shield,
    bg: "bg-teal",
  },
  {
    href: "/plan",
    title: "Build your family plan",
    subtitle: "Downloadable PDF",
    icon: Heart,
    bg: "bg-teal-dark",
  },
];

const MODULE_PREVIEW = [
  { slug: "scams", title: "Scams & Impersonation", icon: AlertTriangle, time: "15 min" },
  { slug: "grooming", title: "Grooming Warning Signs", icon: Heart, time: "20 min" },
  { slug: "sextortion", title: "Sextortion Response", icon: Shield, time: "12 min" },
  { slug: "privacy-settings", title: "Privacy Settings", icon: Lock, time: "18 min" },
  { slug: "device-protection", title: "Device Protection", icon: Smartphone, time: "10 min" },
  { slug: "dns-router", title: "DNS & Wi-Fi Hygiene", icon: Wifi, time: "12 min" },
];

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-12">
      {/* Hero */}
      <section className="mb-10">
        <p className="text-xs font-semibold text-teal-dark tracking-wider mb-2">
          FOR AUSTRALIAN PARENTS & TEENS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight mb-3">
          Keep your family safe from modern online threats.
        </h2>
        <p className="text-base text-gray-600 max-w-2xl mb-6">
          Practical, plain-English guidance on scams, grooming, sextortion, privacy
          settings, and home Wi-Fi safety. Built with Australian support services
          like Kids Helpline and eSafety in every step.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/modules"
            className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold px-5 py-3 rounded-xl transition-colors"
          >
            Start learning <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-teal text-gray-800 font-semibold px-5 py-3 rounded-xl transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" /> Emergency contacts
          </Link>
        </div>
      </section>

      {/* Quick actions */}
      <section aria-labelledby="quick-actions-heading" className="mb-12">
        <h3 id="quick-actions-heading" className="text-lg font-bold text-gray-800 mb-4">
          What do you need right now?
        </h3>
        <div className="grid sm:grid-cols-3 gap-3">
          {QUICK_ACTIONS.map(({ href, title, subtitle, icon: Icon, bg }) => (
            <Link
              key={href}
              href={href}
              className="group bg-white border border-gray-100 rounded-2xl p-5 hover:border-teal transition-colors"
            >
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <p className="font-semibold text-gray-800 mb-1">{title}</p>
              <p className="text-sm text-gray-600 flex items-center gap-1">
                {subtitle}
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Module preview */}
      <section aria-labelledby="modules-heading">
        <div className="flex items-baseline justify-between mb-4">
          <h3 id="modules-heading" className="text-lg font-bold text-gray-800">
            Learning modules
          </h3>
          <Link href="/modules" className="text-sm font-semibold text-teal-dark hover:underline">
            View all
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MODULE_PREVIEW.map(({ slug, title, icon: Icon, time }) => (
            <Link
              key={slug}
              href={`/modules/${slug}`}
              className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-teal transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-light flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-teal-dark" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 mb-0.5">{title}</p>
                  <p className="text-xs text-gray-400">{time} read</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}