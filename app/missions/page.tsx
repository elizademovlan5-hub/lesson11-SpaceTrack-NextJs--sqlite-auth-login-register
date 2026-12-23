import { getMissions } from "@/lib/space-data";
import MissionExplorer from "@/components/MissionExplorer";
import SectionTitle from "@/components/SectionTitle";

export default async function MissionsPage() {
  const missions = await getMissions();

  return (
    <main className="shell py-12">
      <SectionTitle
        eyebrow="Flight manifest"
        title="Mission directory"
        description="Search, filter and explore current and upcoming space missions."
      />

      <MissionExplorer missions={missions} />
    </main>
  );
}