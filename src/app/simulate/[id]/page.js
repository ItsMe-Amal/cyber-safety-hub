import { notFound } from "next/navigation";
import ScenarioRunner from "@/components/simulation/ScenarioRunner";
import { getAllScenarioIds, getScenario } from "@/data/scenarios";

export function generateStaticParams() {
  return getAllScenarioIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const scenario = getScenario(id);
  if (!scenario) return {};

  return {
    title: `${scenario.title} - Cyber Safety Hub`,
    description: scenario.description,
  };
}

export default async function ScenarioPage({ params }) {
  const { id } = await params;
  const scenario = getScenario(id);

  if (!scenario) {
    notFound();
  }

  return <ScenarioRunner scenario={scenario} />;
}
