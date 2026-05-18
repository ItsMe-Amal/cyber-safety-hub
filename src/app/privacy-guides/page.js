import PrivacyWalkthrough from "@/components/privacy/PrivacyWalkthrough";
import { getPrivacyGuide } from "@/data/privacyGuides";

export const metadata = {
  title: "Privacy walkthroughs — Cyber Safety Hub",
  description:
    "Step-by-step privacy walkthroughs for Instagram, TikTok, Snapchat, and Discord, built for Australian families.",
};

export default function PrivacyGuidesPage() {
  const guide = getPrivacyGuide("instagram");
  return <PrivacyWalkthrough guide={guide} />;
}
