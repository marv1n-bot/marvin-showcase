import { ArchitectureSection } from '@/components/ArchitectureSection';
import { ChangelogSection } from '@/components/ChangelogSection';
import { ConnectorsSection } from '@/components/ConnectorsSection';
import { CtaSection } from '@/components/CtaSection';
import { Hero } from '@/components/Hero';
import { PortfolioGrid } from '@/components/PortfolioGrid';
import { RoutinesSection } from '@/components/RoutinesSection';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteNav } from '@/components/SiteNav';
import { TeamRoster } from '@/components/TeamRoster';
import { WhyMeSection } from '@/components/WhyMeSection';
import { marvin } from '@/content/team';

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero marvin={marvin} />
        <WhyMeSection values={marvin.pitch} />
        <TeamRoster team={marvin.team} retiredNote={marvin.retiredNote} />
        <RoutinesSection routines={marvin.routines} />
        <ArchitectureSection architecture={marvin.architecture} />
        <ConnectorsSection connectors={marvin.connectors} adminTools={marvin.adminTools} />
        <ChangelogSection changelog={marvin.changelog} />
        <PortfolioGrid portfolio={marvin.portfolio} />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
