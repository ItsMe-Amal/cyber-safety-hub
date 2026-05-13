import { notFound } from "next/navigation";
import PrivacyWalkthrough from "@/components/privacy/PrivacyWalkthrough";
import { getPrivacyGuide, getPrivacyGuideSlugs } from "@/data/privacyGuides";

export function generateStaticParams() {
  return getPrivacyGuideSlugs().map((platform) => ({ platform }));
}

export async function generateMetadata({ params }) {
  const { platform } = await params;
  const guide = getPrivacyGuide(platform);
  if (!guide) {
    return { title: "Privacy walkthrough — Cyber Safety Hub" };
  }

  return {
    title: `${guide.platform} privacy walkthrough — Cyber Safety Hub`,
    description: guide.intro,
  };
}

export default async function PrivacyGuidePlatformPage({ params }) {
  const { platform } = await params;
  const guide = getPrivacyGuide(platform);

  if (!guide) {
    notFound();
  }

  return <PrivacyWalkthrough guide={guide} />;
}
