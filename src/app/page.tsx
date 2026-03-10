import HeroScroll from "@/components/HeroScroll";
import PlaneMorph from "@/components/PlaneMorph";
import DesktopFeature from "@/components/DesktopFeature";
import Globe from "@/components/Globe";

export default function Home() {
  return (
    <main className="w-full flex-col items-center justify-between">
      <HeroScroll />
      <PlaneMorph />
      <DesktopFeature />
      <Globe />
    </main>
  );
}
